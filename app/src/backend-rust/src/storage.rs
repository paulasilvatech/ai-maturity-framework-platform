use anyhow::Result;
use crate::config::AppConfig;

/// Upload a file to Azure Blob Storage (or Azurite in local dev).
/// Uses the REST API directly for maximum compatibility with both
/// Azure Blob Storage and Azurite emulator.
///
/// NOTE: For Azurite (dev), no auth is required.
/// For production Azure, the blob_endpoint should include a SAS token
/// or the service should use Managed Identity (not yet implemented).
pub async fn upload_file(
    config: &AppConfig,
    container: &str,
    blob_name: &str,
    data: Vec<u8>,
    content_type: &str,
) -> Result<String> {
    let url = format!("{}/{}/{}", config.blob_endpoint, container, blob_name);

    let client = reqwest::Client::new();
    let resp = client
        .put(&url)
        .header("Content-Type", content_type)
        .header("x-ms-blob-type", "BlockBlob")
        .header("x-ms-version", "2020-10-02")
        .body(data)
        .send()
        .await?;

    if !resp.status().is_success() {
        anyhow::bail!(
            "Blob upload failed: {} {}",
            resp.status(),
            resp.text().await.unwrap_or_default()
        );
    }

    tracing::info!("Uploaded blob: {}", url);
    Ok(url)
}

/// Delete a file from Azure Blob Storage (or Azurite).
pub async fn delete_file(
    config: &AppConfig,
    container: &str,
    blob_name: &str,
) -> Result<()> {
    let url = format!("{}/{}/{}", config.blob_endpoint, container, blob_name);

    let client = reqwest::Client::new();
    let resp = client
        .delete(&url)
        .header("x-ms-version", "2020-10-02")
        .send()
        .await?;

    if !resp.status().is_success() {
        tracing::warn!("Blob delete failed: {} {}", resp.status(), resp.text().await.unwrap_or_default());
    } else {
        tracing::info!("Deleted blob: {}", url);
    }

    Ok(())
}
