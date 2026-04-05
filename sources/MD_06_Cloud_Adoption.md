# Domínio 06: Cloud Adoption

**Pasta:** `OneDrive_1_2-16-2026 (5)/`
**Total de PDFs processados:** 13

---

## Índice de Arquivos

1. **0 Capability Model - Cloud Adoption** (23,281 caracteres)
2. **Cloud Native** (286 caracteres)
3. **Customer Segments - Cloud Adoption Capability model** (1,942 caracteres)
4. **Customer map - Cloud Security Startup** (2,920 caracteres)
5. **Customer map - Healthcare Enterprise #2** (4,040 caracteres)
6. **Customer map - Healthcare Enterprise** (3,453 caracteres)
7. **Migration Journey - Customer Segments - 1a** (1,080 caracteres)
8. **Migration Journey - Customer Segments -2b-1** (3,230 caracteres)
9. **Migration Journey - Customer Segments -2b** (3,409 caracteres)
10. **Migration Journey Customer - Segments - 1b** (2,036 caracteres)
11. **Migration Journey Customer - Segments -2a** (1,010 caracteres)
12. **Simplified - Cloud Adoption- 11x17** (5,849 caracteres)
13. **Total Cost of Ownership** (1,184 caracteres)

---

## 0 Capability Model - Cloud Adoption
**Arquivo original:** `0 Capability Model - Cloud Adoption.pdf`
**Texto extraído:** 23,281 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Initial Repeatable Defined Managed Optimizing
Capabilities / Stages JTBDs
Few defined processes. Operations are mostly ad-hoc, manual. Processes are somewhat defined and therefore repeatable. Most processes are well-defined but not fully automated. There are clear Processes are robust, mostly automated and well-tested. Feedback loops is in place, High degrees of automation are in place, allowing teams to focus on even further
procedures for handling issues, but significant manual work remains. allowing for automatic corrections based on telemetry. optimization and innovation.
The ability of a workload to recover from infrastructure or service
disruptions and mitigate disruptions, such as misconfigurations or
Requirements & Planning
 Requirements & Planning
 Requirements & Planning
 Recovery
 Resilience

transient network issues.


Reliability objectives are considered.   Basic reliability objectives (e.g., SLO, RTO) set in order to Workloads have well-defined reliability and recovery metrics that Recovery processes are fully automated.   Full stack redundancy across compute, data, network, and other
guarantee a certain level of service to customers. Based on take into account service criticality and seasonality.   infrastructure tiers.  
customer needs.  
Requirements & Planning
 Resilience
 Testing

Resilience
 Recovery

Define and track indicators about the operation of the application Minimal or no redundancy. Reliance on single, large resources Automated testing of recovery procedures in place; run on a
Resilience

that reflect business needs.   rather than multiple, smaller resources.   Multiple, smaller resources are favored over single, large regular cadence or as part of deployment pipeline automation. Disaster recovery plans are regularly carried out, tested, and
Limited redundancy for key infrastructure components resources to reduce the impact of a single failure on the overall Learnings from testing are applied to regularly improve processes. improved based on organization’s needs.  
implemented   workload.  
Resilience
 Recovery

Reliability Testing

Protect as much of the application as possible from failure, even if May have basic setup for backup and disaster recovery, but
Testing
 Recovery

individual workloads fail.   utilizing it is a manual process.   Application is thoroughly tested under simulated extreme
Testing focused on individual components (i.e. unit testing) Some automatic notification of failures, some automated recovery conditions. Chaos engineering/Fault injection testing
processes in place.  
Recovery
 Testing

Recover from incidents.   Manual testing (e.g. testing in development).
Testing

With higher component decoupling, Integration and end-to-end
Testing

testing. becomes necessary. Recovery procedures are tested
Maximize resiliency of the application under diverse adverse
against common failures and/or scenarios that led to failures
conditions.
before are recreated and tested against.
The ability of workload to adjust to changes in demands, including
handling an increase in load without compromising user
Requirements & Planning
 Requirements & Planning
 Requirements & Planning
 Scalability
 Requirements & Planning

experience and, conversely, conserve resources when there is a
No formal; performance requirements defined. Begin to Performance requirements begin to be defined   Well-defined performance targets defined for critical workloads. Workloads are designed to be loosely coupled and scalable to Well-defined performance targets for al workloads. Performance
decrease in load. Performance efficiency is about effective use of
understand patterns for existing workloads.   Key metrics for each, such as CPU utilization, memory usage, respond to increases and drops in demand. Techniques such as targets are continuously revisited based on organizational
resources.
network throughput, and response times identified.   caching, load balancing, multi-region deployments to improve priorities.  
Scalability

performance are widely adopted.  
Scalability

Dedicated VMs with some auto-scaling enabled. Basic capacity
Requirements & Planning
 Scalability
 Scalability

Focus on optimizing existing on-premise hardware. Reliance on planning, based on historical usage data of workloads, is in place.
Define requirements for the performance of the application and pre-provisioned capacity. Preparing for cloud adoption.   Beginning to predict capacity requirements for new workloads.   Workloads begin to be designed to be made of smaller, loosely Flexible architecture and automatic scaling of compute and
Performance Efficiency
plan to meet those requirements.   coupled components that can independently scale as needed. storage, scaling horizontally and vertically as appropriate. Employ
Take advantage of built-in auto-scaling features that automatically advanced analytic techniques to manage capacity in a predictive
trigger scaling operations. Begin to use techniques such as manner.  
Scalability

caching, load balancing.  
Adapt to changes in demand, such that demand is adequately
met at all times, yet resources are not wasted.  
The ability to efficiently utilize resources and achieve outcomes at Awareness & Forecasting
 Awareness & Forecasting
 Awareness & Forecasting
 Awareness & Forecasting
 Awareness & Forecasting

the lowest possible price point while still meeting requirements.


Limited reporting and tooling to understand cloud costs. Some Basic cost tracking of cloud spending is captured and reviewed. Cost model is developed to estimate the initial cost, run rates, and Teams within the organization have comprehensive, real-time Very high goals/KPIs set for measurement of success. Automated
tracking may be done. Little to no forecasting of cost.   ongoing costs of all services.   visibility into their cloud spending with accurate cost projections.   alerts to trigger notifications at key thresholds and detect
Awareness & Forecasting

anomalies to indicate deviations from trend baselines. Cost model
Cost Control & Accountability

Understanding current costs and the cost of required to meet Cost Control & Accountability
 Cost Control & Accountability
 Cost Control & Accountability
 is dynamically updated using real-time cost data, enabling
Manual cost control strategies in place such as manual removal of
application requirements.   advanced analytics with continuous optimization.  
No cost control measures in place.   unused resources, re-evaluating underutilized resources.   Some optimization strategies in place, such as selecting the most Guardrails such as release gates, governance policies, resource
suitable and cost-effective billing model per service, data tiering, limits, and access controls are in place. Teams are accountable for
Cost Optimization Cost Control & Accountability
 Cost Control & Accountability

and applying governance to limit configurations based on cost control in their areas.  
Labor Cost Optimization
 Labor Cost Optimization 
Balance cost, performance and reliability to optimize business environment (e.g., dev, pre-production, production). Strategies Optimized due to automation of cloud resource consumption.  
No optimization, the organization assumes all the expenses The organization starts to rely on non-compute managed services
value.   take into account requirements for resiliency, performance. 

derived from the operational overhead of infrastructure (e.g. databases, storage) to reduce their operational overhead.
Labor Cost Optimization

management.
Labor Cost Optimization
 Labor Cost Optimization

Operational expenses are optimized to meet business and
Optimize the expenses of managing and maintaining cloud The organization starts to rearchitect their apps to take advantage technology requirements, with informed decisions on when to rely
services.  of PaaS services when/if appropriated to reduce operational costs.  on managed services and when to assume operational overhead.
The ability to protect workloads from attacks and recover after Mitigation
 Mitigation
 Mitigation
 Mitigation
 Mitigation

incidents.


Workload allows for unrestricted access. Identity and Access Management begins to be adopted. Security Least-privileged access approach is adopted. Move towards Security shifts left: security issues are tested earlier in deployment Zero trust principles (verify explicitly, least-privileged access,
perimeter approach (i.e. “moat model”,primarily restricting based explicit verification to perform actions. Incident management and pipelines; automated detection of misconfiguration and security assume breach) embraced and applied consistently throughout
on network access) in place. investigation policies are regularly updated based on events. anti-patterns (e.g. secrets checked into). the organization.
Mitigation
 Threat Detection & Incident Response

Reduce the vulnerability of applications   No proactive threat detection. Basic monitoring may be in place,
Threat Detection & Incident Response
 Threat Detection & Incident Response
 Threat Detection & Incident Response
 Threat Detection & Incident Response

but are siloed. Require a lot of manual work to make sense of the
data coming in. Ad-hoc incident response and investigation.   Basic incident management and investigation policy and Comprehensive incident response playbook(s) established.   Changes to the environment are monitored and alerted on in real- Security drills and testing regularly conducted using various
Threat Detection & Incident Response

processes.
  time. Log & metric collection systems are integrated with security compromise scenarios; Threat modeling regularly
Detect and respond to security threats and incidents  
automated alerting. Detailed incident detail records are kept. performed to identify vulnerabilities and proactively set up
Network Security
 Network Security

Post-incident reviews (RCA) are conducted and changes are acted countermeasures. 

Network Security

Traffic is open to the internet.   Firewalls to filter traffic; network segmentation based on
Network Security

upon to reduce probability of re-occurrence.  
Networks begin to be segmented, and identity and network functional intent.  
Prevent unauthorized access to the application network.  
Compliance

attributes block unauthorized access, ensuring that attacks that
Data Security

Network Security

Security breach one network segment can’t easily breach the next. Client- Full compliance-as-code implementation: Automated prevention,
Data Security

Data is not encrypted, nor classified. Unrestricted data access. 

Data Security

server communication built using industry standard protocols.
  Widespread use of VPN. As much of the workload is in a private detection, remediation of non-compliance, in accordance with
Data is consistently classified and appropriate controls are applied
Prevent unauthorized access to data. 

network as possible, forcing public traffic through a gateway. global data protection regulations. All data stored in the cloud,
based on classification (e.g. encryption). 

Compliance

Network is segmented and least-privilege network controls are with compliance to residency regulations in all necessary
Data Security

Minimal compliance according to local regulations. Exclusive
Compliance

applied. 
 geographies--including residency across multiple clouds when
Some data is classified according to sensitivity levels and
Compliance

reliance on on-prem storage.  
Guarantee that application complies with relevant regulation.  
needed.  
mechanisms such as encryption, tokenization, and access control
Remediation of non-compliance by automation of infrastructure
Compliance

are applied where appropriate.


changes. Adherence to compliance within several required
Non-compliance prevention by automatically evaluating planned
geographies are covered, but limited to geographies covered by a
application and infrastructure changes.  
Compliance

single cloud provider. On-prem data residency is still required in
Hybrid on-prem+cloud data storage to address compliance. some cases.  
Adherence to multi-country data regulation via ad-hoc planning
and reviews.  
The ability to support development and run workloads effectively,
gain insight into their operations, and to continuously improve
supporting processes and procedures to deliver business value.


Build & Deploy
 Build & Deploy
 Build & Deploy
 Build & Deploy
 Build & Deploy

Build & deploy processes are manual and ad-hoc; infrastructure Build & deploy processes are well-defined, but still manual. Some Automated build & deploy processes in place. Best practices Fully automated build & deploy processes. All or nearly all Using predictive analytics to predict and remediate failures before
manually managed. Siloed operations and lack of formal teams start using similar process, but with no formal standards.   begin to be shared across teams. Standards begin to be defined.   infrastructure is managed via IaC. Standards and processes are they occur.


Build & Deploy

processes create inefficiencies.   well-defined and shared by teams across the organization.


Minimize the operational overhead of developers when building
Observability
 Observability
 Observability

and deploying applications.  
Observability
 Architecture

Mechanisms to collect metrics, logs and traces from disparate Comprehensive understanding of workload behavior, Advanced pattern detection and forecasting used to discover and
Collecting some telemetry data. Monitoring tools and metrics may workloads and bring them together for an end-to-end view are in performance, reliability, cost, and health. Teams can promptly Majority of applications are based on loosely coupled systems, mitigate risks.  
Observability

be available, but are siloed. Require a lot of manual work to make place. 
 address issues, resulting in minimal Mean Time to Repair (MTTR), allowing organizations to make high-impact changes with
Operational Excellence
Obtain actionable insights about the application and its
sense of the data coming in. Responses to issues are reactive.   maintaining Service Level Objectives (SLOs).   minimal toil and clear separation of concerns.
Architecture

infrastructure.  
Implementing proactive alerting, distributed tracing to gain
Architecture is designed from the ground up to support the
insights into the interactions between disparate systems. Relevant
Architecture
 Architecture

organization business goals and take advantage of cloud-native
Architecture

teams analyze and troubleshoot based on captured information
Architecture is defined by what the team is familiar with, without a Separation of concerns is prioritized, giving preference to technologies. Recommendation systems analyze business and
The ability to plan or adapt the application architecture to make
and historical knowledge.  
cost / benefit analysis framed by the organization business goals.  distributed, loosely coupled architectures over monolithic application metrics to predict the need to make architectural
sure it supports the organization business goals. 
approaches for new applications. Legacy applications begin to be changes and make recommendations. 
rearchitected.
The ability of the organization to align its human resources to Alignment
 Alignment
 Alignment
 Alignment
 Alignment

support its cloud strategy. This includes alignment at different
Leadership and technical teams are not aligned on strategy. There Steps have been made to create alignment (e.g. POCs to prove Leadership and technical teams have reached alignment on the There is a high level of alignment between leadership and Alignment at all levels of the organization regarding cloud
organization levels, team composition flexibility and upskilling.


are misconceptions regarding the implications of adopting the feasibility), but it is still inconsistent. Communication efforts have cloud strategy. There is a growing understanding of the benefits technical teams. Most team members understand and support the strategy. There is a high level of standardization in execution, with
cloud (e.g. job security), as the benefit at different levels of the started, but there are still misconceptions and pockets of and implications, with regular communication and collaboration strategy, and there are structured processes in place to ensure teams strongly adhering to reusable patterns and components.
organization has not been communicated. Execution efforts (e.g. resistance.   efforts in place. Execution is still uncoordinated, as standards are clarity. Misconceptions are rare, and any that arise are quickly People have resources and support necessary to execute.  
Alignment

initial POCs) are isolated and uncoordinated.   still being developed.   addressed through effective communication and training.
The extent to which different levels of the organization agree on
Standards and patterns are developed and adopted by most
Team Flexibility
 Team Flexibility

the cloud strategy and its execution.  
teams.  
Team Flexibility
 Team Flexibility

Teams begin to recognize the need for structural changes, but Team composition is dynamic enough to support business goals
Teams are kept unchanged as new technical challenges appear. adjustments are minimal and often reactive. Onboarding Some proactive measures are taken to adapt team structures in and technical changes without disruption. Advanced Platform
Team Flexibility

Team Flexibility

Leadership & Culture Many processes like developer onboarding are done ad-hoc.   processes are still largely ad-hoc, and there is limited flexibility in response to the cloud strategy. Processes are becoming more Engineering systems provide fast onboarding, supporting changes
The ability of technical teams (IT / development) to adapt their
team composition. Changes are made only when absolutely standardized, but the ability to make changes is still somewhat Technical teams are able to adapt their structures to support the in team composition. Strong Internal mobility culture allows
structure to support the organization cloud strategy, even if it
necessary, and there is resistance to reconfiguration.   constrained by existing processes and resistance from strategy effectively. Onboarding processes are well-defined and allocating individuals to where they are most productive.  
Skills

requires re-configuration.  
management and team members.   efficient, allowing for quicker integration of new team members.
Skills are limited by what is currently available in the team,
There is growing support for internal mobility.  
Skills
 Skills

actually imposing a boundary in how the application can grow
Skills

Skills

and evolve. There is lack of interest in bringing new talent to The team recognize the need for new skills. There is interest in The organization actively updates its learning resources and made
The ability of the technical team to acquire the necessary skills to
Skills

support the cloud strategy.  upskilling, but it is not a priority and is limited to individual The team engages in regular upskilling activities, and there is a them widely available to everyone in the organization. Attracting
develop and maintain the application on the cloud. This includes
efforts. New talent is considered only when absolutely necessary.  structured approach to identifying and addressing skill gaps and High priority is given to acquiring and developing skills. There are new talent is an ongoing activity to cover all skill requirement and
both upskilling and willingness to acquire new talent as needed. 
compiling learning material. The organization occasionally brings well-defined programs and resources available to all team support growth and innovation. 
in new talent when needed.  members. The organization actively seeks to fill skill gaps with
new talent to support growth and innovation. 
Applications can operate at a very large scale with excellent
Applications are operationa  Applications see some gains in reliability, performance, Applications see further gains in reliability, performance, and Applications are highly reliable, performant, secure, and cost
performance. Applications are extremely difficult to attack
security, and cost efficiency. Teams begin to define processes  cost efficiency. Teams have well-defined processes with effective. Tradeoffs between these areas are carefully
Service disruptions may be mitigated, given sufficient time.
when paired with mature DevSecOps processes. ROI on cloud
increasingly consistent results  considered and optimized based on business needs. Teams are
Some lost data may be recovered   The number and frequency of service disruptions are reduced 
investments is high. Teams create industry-leading practices
highly efficient, using high degrees of automation wherever
Workloads can handle demand within the limits of pre-  Workloads are somewhat responsive to increases and  Service disruptions are isolated to smaller resources, resulting
and continuously improve 
possible 
provisioned capacity  decreases in demand  in fewer catastrophic failures for the system and faster
Workloads can almost always quickly and successfully recover
Workloads can be deployed   Automated build and deploy processes bring consistency, recovery times.   Workloads can recover quickly and successfully from the
from service disruptions. Simultaneous loss of multiple
Basic compliance requirements are met.  fewer errors due to manual intervention   Workloads consistently respond to increases and decreases in majority of service disruptions. When they cannot easily be
components is handled via graceful degradation, resulting in
Basic understanding of cloud costs.  Teams can analyze and troubleshoot based on captured demand; performance targets are met for the majority of recovered, tha majority of experiences degrade gracefully.
reduced functionality but very rarely in full system downtime 
information from disparate systems and historical knowledge  critical workloads  Catastrophic failures are rare 
Workloads can scale dynamically with high precision based on
Likelihood of security breaches reduces; impact of security  Teams can promptly address issues, resulting in reduced Mean  Workloads respond to increases and decreases in demand
demand, leading to near perfect hitting of performance
breaches is somewhat contained.  Time to Repair (MTTR)  with precision, leading to reduced underutilization of
Outcomes
targets. 
Company is limiting waste in cloud cost  Likelihood of security breaches reduces further; impact of resources; performance targets are met for the majority of
Teams can deploy and run workloads with the highest
security breaches is further contained  workloads 
efficiency; teams are able to predict and mitigate a large
Company is seeing an ROI from their cloud investment  Teams can deploy and run workloads with little inefficiency 
majority of issues before they occur. 
Workloads are well-protected from all but the most
Workloads well-protected from even highly sophisticated
sophisticated malicious actors. 
malicious actors. 
Company is seeing a strong ROI from their cloud investments
Company sees highest possible ROI from their cloud
investments.
```

---

## Cloud Native
**Arquivo original:** `Cloud Native.pdf`
**Texto extraído:** 286 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Cloud-Native customer journeys

Born in the cloud
Description Customer journey
PaaS
KaaS
Cloud Native

Applications born in the cloud (no need for migration)
VMs
Source: Maryam Maleki, Elizabeth Barnitt, Application Modernization Customer and Field Research (HITS report)
```

---

## Customer Segments - Cloud Adoption Capability model
**Arquivo original:** `Customer Segments - Cloud Adoption Capability model.pdf`
**Texto extraído:** 1,942 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Technical & Business Goals
Migration-Focused
 Optimization-Focused
 Acceleration-Focused

Early stages of migration motivated by Get the most out of workloads running in the Driven by the Cloud, focused on innovation
acquiring the benefits of the Cloud​ Cloud and growth
Prioritie  Prioritie  Prioritie 
Realized that they need cloud capabilities (e.g. scalability,  To improve their cloud cost and processes---as they are  To move faster and to innovat 
availability, security, agility, performance, resiliency, etc.) to already in the cloud   To grow (customer base, revenue, etc.) 
achieve certain business goals   To make sure they get a good deal from migration---i.e. to  To attract talent using modern tech stacks


To reduce on-prem associated costs (e.g. getting rid of data prevent eventual repatriation)​ 
centers, optimizing IT staff   To develop standards and reusable patterns 
To be competitiv   To create “Cloud mindset” in the organization.


Other feature 
To become a “cloud company” or to be up to date with state
of the art tech, be modern​
Customers born in the cloud (whose applications were never on
prem) OR App teams within large Optimization-Focused
Other feature 
organizations OR Fully migrated customers with modernized
Started the cloud adoption journey, and they are at various app 
Other feature 
levels of app modernizatio   All workloads in the cloud (except when not allowed for reasons
Early in their cloud adoption journe   Some workloads already in the cloud but not yet taking full like compliance/regulation, etc. 
With all or majority of workloads on-prem advantage of i   Lack of technical debt hence they can be more agile if they need
New workloads being developed natively on the clou  to switch architecture/stack (or even cloud provider 
Want to move faster, but recognize the need to optimize first  Often cloud-agnostic and/or multi-cloud applications
(and hence focus on that)
```

---

## Customer map - Cloud Security Startup
**Arquivo original:** `Customer map - Cloud Security Startup.pdf`
**Texto extraído:** 2,920 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Cloud Security Startup

Cloud Security Architect
Capabilities
Initial Repeatable Defined Managed Optimizing
“The architecture is primarily Kubernetes-based because we want to be able
to run a lot of the same components in multiple clouds and we don't want
to have to write things that are specific for each cloud. ”
Reliability
This customer is a cloud solution and security architect at a cloud security startup. His role involves
both internal architectural work and customer-facing activities, including product consultation,
security consultation, and cloud architecture consultation. He has extensive experience with both
large established companies and startups, and he emphasizes the importance of scalability, reliability,
and high performance in cloud applications.
Company and Motivation Top Challenges
Performance
Provides a security SaaS solution for cloud Skills

Efficiency
applications. Their primary infrastructure, or Finding the right talent is challenging because
"mothership", is built around Kubernetes and it is the organization requires employees with skills
hosted on AWS. They chose Kubernetes because in multiple cloud platforms. This high bar
they want to deploy the same components in makes recruitment more difficult and places
multiple clouds without having to write cloud- greater expectations on employees to upskill
specific code. AWS was chosen due to its maturity continually.


of managed services and its superior GraphQL
Cost
database capabilities at the time of the company's Cost Management

Optimization
inception.
 There are higher costs associated with
maintaining infrastructure across multiple cloud
providers and regions, which is necessary to
Cloud Journey
meet customer demands. The organization has
to keep cloud costs as low as possible by
This customer is a “born in the cloud” company.
optimizing resource usage, such as spinning
down unused resources and making informed
Their cloud strategy is driven primarily by market
decisions on instance sizes Security
demand, needing to support multiple cloud
providers (including the Big 3, but also other
Scalability Issues in Specific Regions

smaller ones) based on customer requirements.


While scalability is generally not an issue in
major US and European regions, there are
Their strategy remains consistent with no current
challenges in regions like China or specialized
plans for changes
government regions where infrastructure may
not be as readily scalable.


Operational
Surprising Findings
Supporting Less Popular Cloud Providers

Excellence
There is a significant fixed cost associated with
Customers who use Kubernetes rely on its
supporting smaller cloud providers like Oracle
intrinsic features to optimize Reliability,
and Alibaba. Therefore, the organization needs
Performance Efficiency and Cost.
to acquire sufficient business in these providers
to justify the cost


Leadership
& Culture
```

---

## Customer map - Healthcare Enterprise #2
**Arquivo original:** `Customer map - Healthcare Enterprise #2.pdf`
**Texto extraído:** 4,040 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Healthcare Enterprise #2

Engineering Director​​
Capabilities
Initial Repeatable Defined Managed Optimizing
“I would say that the problem areas right now are skill sets and taking the
time to educate the teams around what you need to do to operate in AWS”
This customer is an engineering director who leads an internal consulting team (a center of excellence or
enablement) that comprises strong engineers who assist different application teams in getting up and Reliability
running in the cloud. This team operates across all major cloud service providers, with a significant focus
on AWS. Their work involves establishing best practices, understanding cloud requirements, and
promoting scalable and secure cloud deployments across all lines of business.
Company and Motivation Top Challenges
This enterprise’s cloud journey began around Security: the current separation between the
2019 when it transitioned from a risk-averse security team and the cloud team, which
Performance
stance to embracing the cloud. Their main sometimes leads to misalignment and
Efficiency
motivation was to remain competitive, spurred by communication issues. More integrated teams
observing industry trends and the success of could improve efficiency and security posture.


competitors who were realizing faster time to
market with their products by using public cloud Skills: although there are training programs
services. available, not all teams utilize them effectively.
There is a struggle to get new team members up
Cloud Journey to speed quickly due to pressure from leadership
Cost
to be productive immediately. He advocates for
Optimization
The company culture tends towards risk-aversion. taking the time to complete training to ensure
To overcome it, small initial projects demonstrated long-term efficiency.


the safety and efficacy of public cloud usage and
helped in transforming leadership's mindset. They Cost Optimization: One of the most significant
mainly use AWS, although they give flexibility to challenges. Many teams do not conduct proper
teams and use whatever is needed by app teams costing exercises before deploying to the cloud,
to achieve business goals.

 leading to unexpected expenses. There is a need
for better awareness and proactive cost
Security
They prefer serverless architectures and managed management among teams. They suggest
services to reduce administrative overhead and implementing mandatory training modules on
operational complexity. They prefer to stay away cost management before granting access to cloud
from Kubernetes/EKS due its complexity. Security resources could be beneficial.


has been a significant focus, with dedicated efforts
to implement robust, policy-driven safeguards Team Flexibility, Governance, Communication:
across all CSPs. There's a need for balancing flexibility with
governance to ensure quality and security without
Operational
hampering speed. This customer also points out
Excellence
Surprising Findings the need for better communication and resource
accessibility for teams to be more self-sufficient.


Most of the challenges this customer mentioned
are not technical but organizational, mainly
Operational Excellence: automation is a guiding
related to optimizing human processes and
principle in the organization. They identify the
increasing understanding of what it means to use
need to automate more processes, especially in
the cloud. This includes integration of the security
governance and validation, to reduce manual
Leadership
teams, increasing cloud cost awareness, agility vs.
reviews and error, and to increase efficiency. There
governance balance, and skilling prioritization.


& Culture
is an aspiration to leverage AI to further automate
these processes, although the organization’s risk-
An important challenge is automating more
averse nature is currently a limitation.
processes that are currently done by humans, but
that could be eventually done by AI.
Variation of capability levels between different organizations within the company
```

---

## Customer map - Healthcare Enterprise
**Arquivo original:** `Customer map - Healthcare Enterprise.pdf`
**Texto extraído:** 3,453 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Healthcare Enterprise

Director of Innovation
Capabilities
Initial Repeatable Defined Managed Optimizing
“You have to modernize before you can go to the cloud. That has been a
lesson we learned the hard way.”
Reliability
“Windows is no longer a criteria. We went from “We are a Windows shop,
therefore Azure.” to “Windows is a vendor lock-in mechanism.””
The customer is a director of innovation working across all lines of businesses in a healthcare enterprise
to enable cloud migrations and net new cloud implementations.
Company and Motivation Top Challenges Performance
Efficiency
This healthcare enterprise company offers Lift & Shift approach caused spike in expenses,
retail and health insurance products and leading to some apps brought back on premise

services. They began by bringing monolithic applications onto
containers in Azure and “throwing resources at it until
History Today Aspirations
they scale.” This approach led to a huge spike in
Cloud Journey expenses, which eventually led them to decide to bring
certain application back on premise to modernize before
Cost
Migrated 200+ apps to Azure between 2018 moving to the cloud.


Optimization
and 2020, using services such as VMs, AKS,
Functions, Logic Apps, and others. However, Lack of guidance on modernization strategies

the customer was unhappy with their They described a “trial and error” process when working
experience. with Azure, with a lack of direction or best practices
Costs spiked compared to their on-prem outlined, such as the importance of modernization, how
spending, so they repatriated some to right-size resources, and which services to choose for
workloads back on-premise so that they can highly-performant apps (e.g., relational databases vs
modernize them before migrating. The NoSQL).

 Security
customer believes that Microsoft prioritized
moving their company’s workloads to Azure Perception that Microsoft is behind in working with
quickly instead of partnering with them to OSS; younger developers want GCP

find the right solutions. “Microsoft has to change their mindset, move away from
Windows and MS tech stack and be more flexible, open to
The customer is now moving towards GCP. open source, supporting the workload regardless of the
technology, free sandbox, etc. The young developers
Surprising Findings coming out of college want these and are pushing us
Operational
toward GCP.”
Excellence
Loss of Trust that Microsoft has their
While this customer mentioned VS Code as an example
best interest in mind

of a successful Microsoft open source product, and
This customer believes that Microsoft
believes there is more work to be done.


prioritized moving the company’s
workloads to Azure quickly instead of
Lack of free sandbox environments on Azure blocks
partnering with them to find the right
experimentation

solutions, leading to a loss of trust. They
“GCP has offerings where you can run sandbox for free,
described Microsoft’s mindset as “Let’s get Leadership
where you can use all the open source technology
you to lift and shift. Once you in, then you
available for free, where you can educate yourself for free,
& Culture
are ours” which he felt was “more like a
and where you can have open source developer forum help
marketing strategy versus a partnership.”
available. [...] Right now, if I had to go with any sandbox
environment with Azure, I have to pay for it. No matter
what. That's not case with the Google.”
```

---

## Migration Journey - Customer Segments - 1a
**Arquivo original:** `Migration Journey - Customer Segments - 1a.pdf`
**Texto extraído:** 1,080 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Migration and modernization customer journeys
On-prem to the cloud
Description Customer journey
Scenario 4: When lift and shift is not the best move

PaaS, AKS,
Customer thinks or is told by Microsoft Field that “lift and shift” to Azure VMs is the easiest and
serverless
On-prem VMs Cloud VMs
fastest option without considering what’s the best solution for their use case or knowing the
difference between operating on-prem VMs vs. cloud VMs. Problems usually arise in the first 1-2
Uninformed
years due to architectural issues and cloud spend surprises.


or
misinformed
Scenario 4a: Customer scrambles to learn how to efficiently manage Azure VMs to avoid
unexpected cost

customer
Scenario 4b: Customer is forced to modernize the app

Scenario 4c: Customer moves the workload back on-prem to start over the right way.
Scenario 4d: If customer was misinformed or misguided by MS field, they may lose trust in
AWS / GCP
Microsoft and move to AWS or GCP.
Source: Maryam Maleki, Elizabeth Barnitt, Application Modernization Customer and Field Research (HITS report)
```

---

## Migration Journey - Customer Segments -2b-1
**Arquivo original:** `Migration Journey - Customer Segments -2b-1.pdf`
**Texto extraído:** 3,230 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
“
We're huge proponents of cloud shared responsibility
model. Application teams can deploy whatever they
want into public cloud. Obviously we have
Customer Examples
guidelines, [...].  
I would say that the problem areas right now are
Financial Enterprise #1 - [AWS]

skill sets and taking the time to educate the teams
Financial Enterprise #2 - [AWS]

Healthcare Enterprise - [AWS]

All apps are redesigned for the cloud before
They have a migration team that around what you need to do to operate in AWS
Adopted the public cloud to remain competitive.
migration. Most use PaaS and serverless,
comes in, analyzes the app, and
App teams within the company have a variety of
except a few with legacy components. Their
depending on the workload and LoB
adoption journeys, from L&S to cloud-native (for
engineers want to write cutting edge code and
team’s needs, rehosts to cloud VMs
greenfield applications)
don’t want to work on mundane VM
or refactors to PaaS.
maintenance tasks.
“
All application patterns, end-to-end, are directed by
Logistics Enterprise- [GCP]
 Consumer Data Reporting Company -
the architecture team. They're enforced by the
Transportation Enterprise - [AWS]

Wanted to quickly move out of data [AWS]

engineering managers. Any deviation requires an
Did an initial lift and shift to cloud VMs. Now
centers so they don’t have to renew the One-step migration+modernization
exception - why is it happening? It requires cost
using the freed up resources to refactor the
licenses or replace end-of-life hardware, would’ve taken them 3 yrs, so they did lift
apps to PaaS. It took them time to get the impact and technical feasibility analysis, infra sizing.


so they did lift and shift onto cloud VMs. and shift in 1 yr to cut some cost and be on
engineers to let go of the familiar VMs and
Now that that’s done, they are taking the cloud. Then took their time modernizing
accept the benefits of PaaS.
Patterns are a response to business needs.


their time modernizing the apps. the apps one by one.
[...] EC2 instances are for when workloads are
predominantly predictable and heavy processing is
required. Say, for analytical workloads, or actuarial
Consultancy

Insurance Company - [AWS, Azure]

Some of their customers prefer IaaS Media Company - [Azure, AWS, GCP]
 workloads there are dedicated instances because
They have approved architecture patterns that
because they don’t want to put all their They don’t want IaaS or PaaS. They want they're more cost effective. [...] If I know I have a
they choose based on app needs. Patterns
eggs in one managed basket. Others everything SaaS so they don’t have to
predictable workload that peaks every Friday, I will
dictate choice of hosting tech (IaaS, PaaS). PaaS
want IaaS because they already have manage even at the PaaS level. They only
do reserved EC2 instances for three years. It gives me
is used mostly for scaling and is considered
people who know how to manage VMs host some apps on IaaS that have legacy
almost a gain of 50% in cost.
more expensive than IaaS.
and don’t want to train them to manage components that can’t be touched.
new tech.
[...]You would take something on a path of PaaS if
you think there is a requirement of scale.
```

---

## Migration Journey - Customer Segments -2b
**Arquivo original:** `Migration Journey - Customer Segments -2b.pdf`
**Texto extraído:** 3,409 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Customer Examples
“
The architecture is primarily Kubernetes-based because we
Developer Tools Startup - [AWS, GCP, Azure, Netlify]
 Cloud Security Startup - [AWS, GCP, Azure, and others]

want to be able to run a lot of the same components in
Deploy to various cloud providers based on their customers’ Provides a security SaaS solution for cloud applications. Their primary
multiple clouds and we don't want to have to write things
needs. They have a strong skillset in terms of running and infrastructure, is built around Kubernetes and is hosted on AWS. They
that are specific for each cloud.
managing the cloud, with several ex-Googlers/ex-GCP chose K8s because they want to deploy the same components in
employees on staff. The organization is proud of their strong multiple clouds without having to write cloud-specific code. Chose AWS
technical expertise and have high confidence in their efficient because its mature managed services and its superior GraphQL
usage of the cloud. database capabilities at the time of the company's inception.
“
I don't want my operations team having to patch vms,
Design Software Startup - [AWS]

Emergency Preparedness Startup - [AWS, GCP, Azure]

having to upgrade duo to technical debt because it's
Building a collaborative design tool. This company’s founders
This is a cloud-native company that tries to use PaaS as much as
running a server 2012 and we have to move to 2016,
come from a VR and UI design background. They use managed
possible, containers if PaaS is not an option, and VMs if none of those
having to troubleshoot EC2s or compute backups.


services from AWS, such as Amplify and DynamoDB, aiming to
are possible. The cost of refactoring older applications is not worth the
allow their developers to focus on writing application code
reward for them, so they keep them on VMs. Labor cost of managing
rather than managing infrastructure. What I want is my operations teams creating
many containers with different images is a concern for them.
automation, focusing on proactive troubleshooting
instead of reactive.


Insurance Company- [AWS]
 So as you get away from that legacy running on servers,
ClearData Networks - [AWS, Azure]

This cloud-native company’s number one criteria for choosing True cloud-native company with experience modernizing legacy having to worry about patching and backups and
application they inherit as part of acquisitions. They are very intentional
cloud services is having to do as little maintenance as possible. vulnerabilities towards a cloud native, event driven
about optimizing operations by using cloud-native and PaaS/SaaS
They don’t want to spend money and resources on something
architecture that's running on serverless, PaaS services or
services s that they can work on innovative and proactive stuff instead
that would not differentiate them from their competitors. Most
SaaS services, you can enable your team, 1) to be a lot
of maintaining legacy Infra. Their execs boast about being the most
of their workloads are on PaaS with some compute on AKS/EKS.
leaner. You don't need such a large operations team. And
modern cloud-native company in the industry, using their high
2) it enables your team to not get bogged down on all
availability, low downtime, and minimal maintenance as selling points
that boring stuff and to push forward and push the
for their customers.
envelope and innovate.
```

---

## Migration Journey Customer - Segments - 1b
**Arquivo original:** `Migration Journey Customer - Segments - 1b.pdf`
**Texto extraído:** 2,036 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Customer Examples
“
When we started with Azure, we were just saying “Ok, you
are the boss here. You are telling us this [lift & shift strategy]
Digital Media Enterprise - [AWS, Azure]

Financial Services Enterprise - [AWS, Azure]
 is good? Ok, let’s go! We are trusting you.”


Had a contract to move 70% of their workload to Azure
They initially did lift and shift to Azure VMs, but then ran
but after moving the first app, they started seeing
into outages and perf issues and got frustrated by lack of
[... Then] the business leads who were responsible for those
problems. Microsoft architects told them they had
care and partnership from Microsoft support. So now they
applications saw a spike in their expenses for any
everything they needed for this app, but after migration
are moving all of that to AWS.
application versus on prem. It was costing them more on
they had to refactor every single workload to work on
cloud versus on prem because we just did lift and shift.
Azure. They pulled back from that contract and only have
30% of their workload on Azure. There was no modernization.


[... Now, we know that] Microsoft’s point of view is “Let’s get
Healthcare Enterprise - [GCP, Azure]

you to lift and shift. Once you are in, then you are ours.”
Microsoft account team pushed them to do lift and shift of
That mindset is more like a marketing strategy than a
200 apps. Cost spiked compared to on-prem, so they
Online Retailer, Enterprise - [GCP]

partnership. That's what we had to deal with.


moves some apps back on-prem so that they can
Did a lift and shift to GCP. Then had a rude awakening
modernize them before migrating. Believes Microsoft
when their bill went from $1.5M to $8M. So they moved
wanted them to become Azure customers quickly instead [...] And recently because of all this, there has been push to
to various SaaS services because they didn’t want to
of partnering with them to find the right solution. They are
go towards GCP.
manage anything anymore.
now moving away from Azure to GCP.
```

---

## Migration Journey Customer - Segments -2a
**Arquivo original:** `Migration Journey Customer - Segments -2a.pdf`
**Texto extraído:** 1,010 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Migration and modernization customer journeys
On-prem to the cloud
Description Customer journey
Scenario 1: Modernization

On-premise hardware PaaS, AKS, serverless
Customer knows modernizing the application is the best option and has the time, expertise, and
resources to rearchitecture/rebuild it.
Scenario 2: Lift and shift, then modernization

Informed
Customer knows modernizing the app is the best option, but doesn’t have time, expertise, or
On-premise hardware Cloud VMs PaaS, AKS, serverless
customer resources for it. They choose to lift and shift to Azure VMs first to buy time or free up resources,
then modernize in the next phase.
Scenario 3: Well-thought-out lift and shift

On-premise hardware Cloud VMs
Customer knows rehosting/replatforming to Azure VMs is the best option for the application and
has the knowledge and expertise to manage cloud VMs and optimize cost.
Source: Maryam Maleki, Elizabeth Barnitt, Application Modernization Customer and Field Research (HITS report)
```

---

## Simplified - Cloud Adoption- 11x17
**Arquivo original:** `Simplified - Cloud Adoption- 11x17.pdf`
**Texto extraído:** 5,849 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Key Drivers / Stages Initial Repeatable Defined Managed Optimizing
Minimal or no redundancy. Reliance Basic reliability objectives set. Limited Loosely coupled resources favored to Fully automated recovery processes. Full stack redundancy across all
on single, large resources rather than redundancy for key components. minimize failure impact. Some Automated testing of recovery infrastructure tiers. Regularly tested
multiple, smaller resources. Manual Testing focused on individual automated recovery processes and procedures, regularly run and and continuously improved disaster
Reliability
testing, backup, and recovery. components.
 metrics in place. Recovery procedures improved based on learnings. recovery plans. Application testing
tested against common scenarios. under extreme conditions, including
chaos engineering and fault injection.
No formal performance requirements; Some performance requirements. Performance targets defined for Workloads are loosely coupled and Performance targets defined and
Performance Reliance on pre-provisioned capacity. Some auto-scaling enabled. Basic critical workloads. Smaller, loosely- scalable. Caching, load balancing, and continuously revisited. Flexible
capacity planning based on historical coupled, independently-scaled multi-region deployments are widely architecture. Automatic horizontal,
Efficiency usage data.



 components are preferred. Some adopted. vertical scaling of compute and
auto-scaling, caching, load balancing storage. Advanced analytics used for
used. predictive capacity management.
Limited reporting & tracking of cloud Basic cost tracking. Manual cost Cost model is developed. Cost- Real-time visibility. Accurate cost Very high goals/KPIs. Dynamically
costs with little to no forecasting. No control strategies. Some use of effective billing models, data tiering, & projections. Spending guardrails in updated cost model. Cloud
Cost Estimation
cost control measures. No operational managed cloud services to reduce cost governance are used. PaaS is place. Teams accountable for cost consumption optimized via
cost optimization. operational costs. used for reduced operational costs. control for their areas. automation. Operational costs
optimized by informed service
selection.
Zero trust applied consistently.
Little threat detection; basic, siloed Initial adoption of IAM; security Least-privileged access with explicit Security shifts left in deployment
Regular security drills, testing, threat
monitoring. Ad-hoc incident perimeter approach. Basic incident verification. Comprehensive incident pipelines. Real-time monitoring and
modeling. Automated compliance-as-
Security response. Data is unencrypted, management processes. Some data management policies and response alerting. Widespread VPN use, private
code for prevention, detection, and
unclassified with unrestricted access. classified and protected. Adherence to playbooks. Firewalls, network networks; segmented networks with
remediation of non-compliance.
multi-country regulations through ad- segmentation, data classification. least-privilege controls. Automatic
Minimal compliance with
hoc planning and reviews. Automated compliance remediation. prevention of non-compliance.
regulations.
Manual build and deploy processes Defined but manual build and deploy Best practices for automated build & Fully automated build & deploy; IaC. Predictive analytics for failure
Operational
with siloed operations. Limited processes. Metrics, logs, traces deploy. Prompt issue resolution with Well-defined standards, processes prediction, remediation. Advanced
telemetry data and reactive issue collected for an E2E view. Proactive minimal MTTR. Distributed, loosely shared across teams. Majority of apps pattern detection and forecasting for
Excellence
responses. Architecture based on alerting and distributed tracing. coupled architectures prioritized; use loosely coupled. risk mitigation. Architecture designed
legacy applications rearchitected. to support business goals.
team familiarity, not business goals.
Leadership and technical teams Alignment efforts are inconsistent; Leadership and technical teams are Strong alignment between leadership Teams have necessary resources and
misaligned on strategy. Isolated, ongoing resistance. Teams make aligned on cloud strategy. Execution and technical teams. Adaptable team support. Team composition is
Leadership & uncoordinated execution. Skills minimal, reactive adjustments. remains uncoordinated. Teams are structures; efficient onboarding; dynamic; advanced onboarding
limited to current capabilities. Upskilling is limited to individual adapting structures, but changes are support for internal mobility. Skill systems; strong internal mobility
Culture efforts. New talent only when constrained. Regular upskilling and acquisition and development are culture. Org actively updates learning
absolutely necessary. occasional new talent. prioritized; active efforts to fill skill resources and attracts new talent to
gaps with new talent. cover skill requirements.
Applications are operational Applications see some gains in Applications see further gains in Applications are highly reliable, Applications can operate at a very
reliability, performance, security, and reliability, performance, and cost performant, secure, and cost effective. large scale with excellent performance.
cost efficiency. Teams begin to define efficiency. Teams have well-defined Tradeoffs between these are carefully Applications are extremely difficult to
Outcomes
processes. processes with increasingly consistent considered and optimized based on attack when paired with mature
results. business needs. Teams are highly DevSecOps processes. High ROI on
efficient, using automation wherever cloud investments. Teams create
possible. industry-leading practices.
```

---

## Total Cost of Ownership
**Arquivo original:** `Total Cost of Ownership.pdf`
**Texto extraído:** 1,184 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Total Cost of Ownership
Unmanaged Fully Managed
IaaS
 KaaS
 PaaS

(e.g., VMs) (e.g., AKS) (e.g., App Service,
Functions)
Benefits of using PaaS
Lower Higher
Migration Cost
are not always known
Replatforming or refactoring to
PaaS is costly upfront and requires
expertise. The ROI of that is not
Lower * Higher
Cloud Service Cost
clear to some companies. PaaS
Ops is thought to require more or
different expertise from IaaS Ops
that they already know how to do.
The cost saving potentials of PaaS
Higher ** Lower
Ongoing Labor Cost (about 30%/year) is also not
broadly known.


Source: Maryam Maleki, Elizabeth Barnitt,
Application Modernization Customer and Field
* Requires proper management; understanding difference between managing on prem hardware vs cloud resources


Research (HITS report)
** Labor cost may initially appear lower to customers for IaaS because of the perception that it is easier to reskill on-
prem workforce to manage VMs than to work with managed cloud services. However, longer term IaaS is likely to
require higher labor costs than PaaS, because the customer is responsible for managing more of the infrastructure
stack (e.g., OS, runtime).
```

---
