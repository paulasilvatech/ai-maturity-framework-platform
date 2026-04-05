targetScope = 'resourceGroup'

@description('AZD environment name')
param environmentName string

@description('Azure location')
param location string = resourceGroup().location

// ── Entra ID parameters (set via: azd env set <VAR> <VALUE>) ────────────────
@description('Entra ID tenant ID for JWT validation')
param azureAdTenantId string = ''

@description('Entra ID application (client) ID for the backend app registration')
param azureAdClientId string = ''

@description('Optional PostgreSQL connection string for Rust backend')
@secure()
param databaseUrl string = ''

@description('Optional PostgreSQL host used when DATABASE_URL is not provided')
param postgresHost string = ''

@description('Optional PostgreSQL database name used when DATABASE_URL is not provided')
param postgresDatabase string = ''

@description('Optional PostgreSQL username used when DATABASE_URL is not provided')
param postgresUser string = ''

@description('Optional PostgreSQL password used when DATABASE_URL is not provided')
@secure()
param postgresPassword string = ''

@description('PostgreSQL admin login for managed server provisioning (used only when DATABASE_URL is not provided)')
param postgresAdminLogin string = 'aimaturityadmin'

@description('PostgreSQL admin password for managed server provisioning (used only when DATABASE_URL is not provided)')
@secure()
param postgresAdminPassword string = ''

var resourceToken = uniqueString(subscription().id, resourceGroup().id, location, environmentName)
var deployManagedPostgres = empty(databaseUrl)
var managedPostgresServerName = 'azpg${resourceToken}'
var managedPostgresDatabaseName = 'ai_maturity_db'
var managedDatabaseUrl = 'postgresql://${postgresAdminLogin}:${postgresAdminPassword}@${managedPostgresServerName}.postgres.database.azure.com:5432/${managedPostgresDatabaseName}?sslmode=require'
var computedDatabaseUrl = !empty(databaseUrl)
  ? databaseUrl
  : (!empty(postgresHost) && !empty(postgresDatabase) && !empty(postgresUser) && !empty(postgresPassword)
      ? 'postgresql://${postgresUser}:${postgresPassword}@${postgresHost}:5432/${postgresDatabase}?sslmode=require'
  : (!empty(postgresAdminPassword) ? managedDatabaseUrl : ''))
var effectivePostgresHost = deployManagedPostgres ? '${managedPostgresServerName}.postgres.database.azure.com' : postgresHost
var effectivePostgresDatabase = deployManagedPostgres ? managedPostgresDatabaseName : postgresDatabase
var effectivePostgresUser = deployManagedPostgres ? postgresAdminLogin : postgresUser
var effectivePostgresPassword = deployManagedPostgres ? postgresAdminPassword : postgresPassword

// ── Managed Identity ─────────────────────────────────────────────────────────

resource userAssignedIdentity 'Microsoft.ManagedIdentity/userAssignedIdentities@2023-01-31' = {
  name: 'azid${resourceToken}'
  location: location
}

// ── Log Analytics workspace (required by Application Insights) ───────────────

module logAnalytics 'br/public:avm/res/operational-insights/workspace:0.11.1' = {
  name: 'logAnalyticsDeployment'
  params: {
    name: 'azlog${resourceToken}'
    location: location
    skuName: 'PerGB2018'
    dataRetention: 30
  }
}

// ── Application Insights ─────────────────────────────────────────────────────

module appInsights 'br/public:avm/res/insights/component:0.4.2' = {
  name: 'appInsightsDeployment'
  params: {
    name: 'azai${resourceToken}'
    location: location
    workspaceResourceId: logAnalytics.outputs.resourceId
    kind: 'web'
    applicationType: 'web'
  }
}

// ── App Service Plan ─────────────────────────────────────────────────────────

module appServicePlan 'br/public:avm/res/web/serverfarm:0.7.0' = {
  name: 'appServicePlanDeployment'
  params: {
    name: 'azasp${resourceToken}'
    location: location
    kind: 'linux'
    reserved: true
    skuName: 'B1'
    skuCapacity: 1
    zoneRedundant: false
  }
}

// ── PostgreSQL Flexible Server (managed when DATABASE_URL is not provided) ──

resource postgresServer 'Microsoft.DBforPostgreSQL/flexibleServers@2024-08-01' = if (deployManagedPostgres) {
  name: managedPostgresServerName
  location: location
  sku: {
    name: 'Standard_B1ms'
    tier: 'Burstable'
  }
  properties: {
    createMode: 'Create'
    version: '16'
    administratorLogin: postgresAdminLogin
    administratorLoginPassword: postgresAdminPassword
    storage: {
      storageSizeGB: 32
      autoGrow: 'Enabled'
    }
    backup: {
      backupRetentionDays: 7
      geoRedundantBackup: 'Disabled'
    }
    network: {
      publicNetworkAccess: 'Enabled'
    }
    highAvailability: {
      mode: 'Disabled'
    }
  }
}

resource managedPostgresDatabase 'Microsoft.DBforPostgreSQL/flexibleServers/databases@2024-08-01' = if (deployManagedPostgres) {
  name: managedPostgresDatabaseName
  parent: postgresServer
  properties: {
    charset: 'UTF8'
    collation: 'en_US.utf8'
  }
}

resource postgresFirewallAllowAzure 'Microsoft.DBforPostgreSQL/flexibleServers/firewallRules@2024-08-01' = if (deployManagedPostgres) {
  name: 'AllowAllAzureServicesAndResources'
  parent: postgresServer
  properties: {
    startIpAddress: '0.0.0.0'
    endIpAddress: '0.0.0.0'
  }
}

// ── Backend App Service ──────────────────────────────────────────────────────

resource backendApp 'Microsoft.Web/sites@2024-04-01' = {
  name: 'azbe${resourceToken}'
  location: location
  tags: {
    'azd-service-name': 'backend'
  }
  identity: {
    type: 'UserAssigned'
    userAssignedIdentities: {
      '${userAssignedIdentity.id}': {}
    }
  }
  properties: {
    serverFarmId: appServicePlan.outputs.resourceId
    httpsOnly: true
    siteConfig: {
      linuxFxVersion: 'NODE|20-lts'
      alwaysOn: false
    }
  }
}

resource backendAppSettings 'Microsoft.Web/sites/config@2024-04-01' = {
  name: 'appsettings'
  parent: backendApp
  properties: {
    APP_ENV: 'production'
    NODE_ENV: 'production'
    PORT: '8080'
    FRONTEND_URL: 'https://${frontendApp.properties.defaultHostName}'
    DATABASE_URL: computedDatabaseUrl
    POSTGRES_HOST: effectivePostgresHost
    POSTGRES_DATABASE: effectivePostgresDatabase
    POSTGRES_USER: effectivePostgresUser
    POSTGRES_PASSWORD: effectivePostgresPassword
    // Entra ID — set via: azd env set AZURE_AD_TENANT_ID <value>
    AZURE_AD_TENANT_ID: azureAdTenantId
    AZURE_AD_CLIENT_ID: azureAdClientId
    AZURE_AD_ISSUER: !empty(azureAdTenantId) ? '${environment().authentication.loginEndpoint}${azureAdTenantId}/v2.0' : ''
    // Application Insights
    APPLICATIONINSIGHTS_CONNECTION_STRING: appInsights.outputs.connectionString
    ApplicationInsightsAgent_EXTENSION_VERSION: '~3'
    // Build
    SCM_DO_BUILD_DURING_DEPLOYMENT: 'true'
    WEBSITE_NODE_DEFAULT_VERSION: '~20'
  }
}

// ── Frontend App Service ─────────────────────────────────────────────────────

resource frontendApp 'Microsoft.Web/sites@2024-04-01' = {
  name: 'azfe${resourceToken}'
  location: location
  tags: {
    'azd-service-name': 'frontend'
  }
  identity: {
    type: 'UserAssigned'
    userAssignedIdentities: {
      '${userAssignedIdentity.id}': {}
    }
  }
  properties: {
    serverFarmId: appServicePlan.outputs.resourceId
    httpsOnly: true
    siteConfig: {
      linuxFxVersion: 'NODE|20-lts'
      alwaysOn: false
    }
  }
}

resource frontendAppSettings 'Microsoft.Web/sites/config@2024-04-01' = {
  name: 'appsettings'
  parent: frontendApp
  properties: {
    NODE_ENV: 'production'
    NEXT_PUBLIC_API_URL: 'https://${backendApp.properties.defaultHostName}'
    NEXT_PUBLIC_AZURE_AD_CLIENT_ID: azureAdClientId
    NEXT_PUBLIC_AZURE_AD_TENANT_ID: azureAdTenantId
    NEXT_PUBLIC_AZURE_AD_REDIRECT_URI: 'https://${frontendApp.properties.defaultHostName}'
    NEXT_PUBLIC_DEV_MODE: 'false'
    // Application Insights
    APPLICATIONINSIGHTS_CONNECTION_STRING: appInsights.outputs.connectionString
    ApplicationInsightsAgent_EXTENSION_VERSION: '~3'
    // Build
    SCM_DO_BUILD_DURING_DEPLOYMENT: 'true'
    WEBSITE_NODE_DEFAULT_VERSION: '~20'
  }
}

// ── Outputs ──────────────────────────────────────────────────────────────────

output RESOURCE_GROUP_ID string = resourceGroup().id
output BACKEND_WEBAPP_NAME string = backendApp.name
output FRONTEND_WEBAPP_NAME string = frontendApp.name
output BACKEND_URL string = 'https://${backendApp.properties.defaultHostName}'
output FRONTEND_URL string = 'https://${frontendApp.properties.defaultHostName}'
@secure()
output DATABASE_URL string = computedDatabaseUrl
output POSTGRES_HOST string = effectivePostgresHost
output POSTGRES_DATABASE string = effectivePostgresDatabase
output POSTGRES_USER string = effectivePostgresUser
@secure()
output POSTGRES_PASSWORD string = effectivePostgresPassword
output APPLICATIONINSIGHTS_CONNECTION_STRING string = appInsights.outputs.connectionString
