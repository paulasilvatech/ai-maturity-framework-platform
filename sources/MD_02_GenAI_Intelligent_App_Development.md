# Domínio 02: GenAI Intelligent App Development

**Pasta:** `OneDrive_1_2-16-2026 (1)/`
**Total de PDFs processados:** 6

---

## Índice de Arquivos

1. **AI First - Customer Map** (3,198 caracteres)
2. **AI Supported - Customer Map** (3,488 caracteres)
3. **GenAI Intelligent Application Development  - Capability Model** (18,288 caracteres)
4. **GenAI Intelligent Apps - Customer segments** (2,229 caracteres)
5. **Project Trailblaze - Data** (64 caracteres)
6. **Project Trailblaze** (512 caracteres)

---

## AI First - Customer Map
**Arquivo original:** `AI First - Customer Map.pdf`
**Texto extraído:** 3,198 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Self Driving Car Company (AI First)

Tech Lead Manager
Key Drivers / 
Stages Exploring Realizing Transforming Reimagining Pioneering
“The use case is driving behavior, so think of this as a more of a
commentary model. We have our models that drive themselves on the road
and we want to be able to ask questions to the model on why did you take
the right turn, or why did you accelerate, or why did you decide to slow
ROI
down? This is an LLM that is fine tuned on our data and then it basically
comes back saying, accelerating because I see the empty road. When the
customer is riding in the vehicle, they can press a button and ask questions.”
ROI
Skills
“We want to be able to ask questions to the
“I think this is a proofing point for us in terms of
Skills
model on why did you take the right turn, or why
the capability of LLMs to be generalizing to our
did you accelerate, or why did you decide to slow
domain. So we wanted to tackle something that
down? And so on. And this is again an LLM that is
has lower stakes before we introduce LLMs into,
fine tuned on our data. And then it basically
say, driving model and other more critical sort of
comes back saying, accelerating because I see the
workflows. So this is tackling sort of the lowest risk
empty road, I'm decelerating because I see the
part of the stack, if that makes sense. This enable
traffic ahead, or I'm decelerating because I'm in
even this use case working well, enables us to
the school zone, and so on. So commentary
increase that in increase our exposure to LLM
features of that sort.” Data
models in the rest of the stack as well.”
Data Evaluation & monitoring
“These models are independent, but trained on “Eval is always hard. We have done enough evals
the similar model architecture and similar data, if for all different kind of models. The LLM evals
that makes sense. We don't want commentary to needed to be built. We need to build some
interfere in any way with the driving behavior. So specials specific tooling around LLM evals so that
that's primarily the reason why we. Those are people could rank things and give sort of more
Evaluation &
separate. But the information that we feed to the natural language feedback on some of the
monitoring
driving model and information that we feed to the answers instead of just like, yes, no feedback and
commentary model are the same.” whatnot. [We use] weights and biases for metrics
and experimentation. Tracking the log
management is via Memzo and rest of all of the
Platforms
observability is via Google native monitoring with
Grafana based syncs that we host internally and
“Definitely a lot to say that in terms of the what
build dashboards on the part.”
do we use for orchestration. For our pipelines, we
Platforms
use airflow in combination with Kubernetes GKE,
Google Kubernetes engine for running the
containers. This is via our storage is on Google
storage for all of our large scale data. The
metadata stores are all bigquery as well as
AlloyDB and some of the other related managed
Google products as well. Most of the training data
though is on GCP. We use slightly fancy caching
Governance
layer on top of GCS that we have built internally.”
```

---

## AI Supported - Customer Map
**Arquivo original:** `AI Supported - Customer Map.pdf`
**Texto extraído:** 3,488 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Rental Truck Agency (AI Supported)

Vice President
Key Drivers / 
Stages Exploring Realizing Transforming Reimagining Pioneering
“We've been building a support agent for our contact center. It's in
pseudo production. It's being used by some senior agents to ensure that the
information we're providing is relevant and makes sense to them and before
we deploy it at a wider scale to more junior agents, but it is being used by
ROI
actual agents on actual customer interactions.”​
ROI
Skills
“We have a data science team, we have a data
“We're not really at the point where we've proven
engineering team, and then we have a bunch of
it out, but you can extrapolate the ROI by anytime
Skills
app development teams. It was the data science
we help a customer, that means they don't have
and engineering teams that I worked with to
to call us again, which means fewer calls. The
create the project. We talked about the contact
contact center has a number they put on every
center support because we were even testing
call we take. If we did first call resolution 10,000
using our own model as opposed to leveraging
times more this week, then we saved x amount of
something like GPT 35 or something like that.
money. That's how they kind of determine that
And we ended up not really pursuing that.”
figure.”
Data
Data Evaluation & monitoring
“We had quite a learning curve, determining how “No, although we plan on doing it, but no, we
to get our data. We're using it through AI search, haven't yet [and] I don't know [when] we will. At
but getting it formatted in a way that worked some point, we'll want to change the data
effectively, operationalizing, getting the structures we offer so that we could have data
documents up there. Because if they change or specific to certain lines of business , maybe
our wikis change or things, how do we make sure information you don't want everybody to have.
Evaluation &
they get up into not only the data store up there, We would certainly want some tests built to
monitoring
but then get indexed appropriately? How do we confirm that we are never exposing data, as
make sure there's not conflicting information opposed to just relying on users to tell us it
everywhere? So that was probably the most happened, because that's obviously too late.
difficult part, getting the data into it and creating That's where I see it going. For this initial project,
a process to continually update our data.” it wasn't really a concern.”
Platforms
Platforms Governance
“Microsoft provides in the various SDKs you can “A contact center agent working for us has access
pull in. We literally were able to go to Nuget, pull to certain proprietary things that describes how
down the OpenAI package, reference strongly our processes work. We got to be very careful.
typed things, to do what we wanted to do, to pass We segment our data so that a customer facing
in values, to get the chat responses, to change system doesn't have access to that same
temperature values, that kind of stuff. And it was information. We haven't been confident enough
all strongly typed, easy to control. We didn't have yet and we saw what other companies did where
Governance
to fiddle with any JSON or anything like that. It they accidentally put a bunch of their proprietary
was very simple to code, even using intellisense. I info out there. That's really our biggest concern
mean, anybody could have done it so that was right now, data leakage.”
appreciated for sure.”
```

---

## GenAI Intelligent Application Development  - Capability Model
**Arquivo original:** `GenAI Intelligent Application Development  - Capability Model.pdf`
**Texto extraído:** 18,288 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
| |
GenAI Intelligent Application Development
Jessica Rich Ben Hanrahan Ximena Cuenca
Reimagining Pioneering
Transforming
Key Drivers/Stages Exploring Integrating
Unknown
 Hypothesized
 Measurable
 Meaningful
 Transformative

Organizations struggle to prove that the return on GenAI Organizations now have a vision for GenAI and are excited about This stage represents a real achievement, they are experiencing a They are experiencing a meaningful and impactful return on Organizations are changing their identity to respond to the
investments are commensurate with the hype. They’re trying to apply it. Teams face increasing organizational pressure measurable return on their investment. Many organizations will their AI investments. This is having a significant impact on their transformation that the GenAI-driven revenue is bringing.
experiencing high costs experimenting with GenAI and feel to show a return on investment. not need or aspire to go beyond this stage. revenue growth.
pressure to provide tangible evidence to justify the costs.
Demonstrating Value Demonstrating Value Demonstrating Value Demonstrating Value Demonstrating Value
No clear return in this early stage, relying mostly on hype. Organizations have a clear story for how they will provide a return, but it is only hypothesized. Organizations have figured out how to measure the return and enunciate the customer value. At this point, the organization believes in the value of GenAI and they are focused on convincing external The return on GenAI investments is now hard to single out, because it is central to the value of the entire
stakeholders of that value. organization.
ROI
Optimizing GenAI Costs Optimizing GenAI Costs Optimizing GenAI Costs Optimizing GenAI Costs Optimizing GenAI Costs
Costs are a concern, but not systematically measured. Costs are being systematically captured. Reducing costs against the measured value is a priority. Reducing costs is less of a priority, as the returns are substantial. They are moving investments and ramping Risk has been dramatically increased at this point, they are making a heavy gamble on GenAI as the future
up GenAI. of the company.
Challenges Challenges Challenges Challenges Challenges
These “intangible” benefits are difficult to quantify in direct financial terms, challenging organizations to While they have a plan for measuring financial impact, teams are feeling pressure to justify the investment A measurable return is a temporary achievement, maintaining this stage requires monitoring and A meaningful return draws the attention of competitors, maintaining this stage requires monitoring and Convincing external stakeholders about the efficacy of the new technologies and justification of the heavy
rethink how they measure ROI. and time spent. responding to any changes in user behavior. responding to any changes in the larger market. investments becomes the most difficult task at this stage.
Limited
 Functional
 Fluent
 Cutting Edge
 Pioneering

Organizations that are new to GenAI and do not have much While these organizations are still new to GenAI, they have This is a substantial achievement for some organizations, and for Teams and individuals are keeping on top of the latest Teams and individuals are pushing what is possible and
experience with AI need to quickly skill up. Not all organizations developed some pragmatic, functional competencies. others the starting point. Existing talent dictates the starting developments and are quick to try out new features or models. innovating the capabilities of the underlying models for business
start in this stage if they have previous AI experience. stage for this key driver. Organizations are looking to stay towards the front of GenAI. needs. Very few companies will need to reach this stage.
Leveraging GenAI Leveraging GenAI Leveraging GenAI Leveraging GenAI Leveraging GenAI
Able to use heavily mediated experiences, such as setting up a chatbot. Able to use basic features of the GenAI models to get reliable, programmatic responses. Teams are able to use advanced features to create novel applications. Continuously building PoC’s with new features and experimenting with different ways to leverage GenAI in These are experts in the field and envied by the industry. Teams quickly incorporate new capabilities into
their products/systems. their systems.
Skills
Developing/Growing Skills Developing/Growing Skills Developing/Growing Skills Developing/Growing Skills Developing/Growing Skills
There is only a small group of motivated individuals working in the space. There is a growing interest in GenAI at the organization and basic training programs are underway. Widespread knowledge of how to leverage GenAI, hiring programs in full swing for GenAI/AI skills. Largely self-driven at this point, as teams stay on top of the latest research and announcements to know The experts are pushing the boundaries of knowledge and disseminating it throughout the organization.
what is coming.
Fine-Tuning Fine-Tuning Fine-Tuning Fine-Tuning Fine-Tuning
No activities, sometimes they will refer to prompt-engineering as fine-tuning. No real fine-tuning, sometimes they refer to augmenting with data as fine-tuning. The tuning they often refer to at this point will be more around adjusting hyperparameters. Fine-tuning/training on top existing models or using pre-trained models. They will be training their own models for their specific use case.
Challenges Challenges Challenges Challenges Challenges
This is a very new space and there are a lot of skills that are new to them, they want to have something basic As the complexity of the system grows, they begin to run into the limitations of what they know. They are This stage doesn’t require a high degree of knowledge in GenAI/AI, but as organizations progress they find It takes a significant amount of time to stay up-to-date, it is also difficult to find talent. Quickly transferring research knowledge to product knowledge requires translators that deeply understand
working quickly. having to learn a lot quickly and it feels like it is always changing. the learning curve starts to get much steeper. research and products.
Unpredictable
 Inconsistent
 Consistent
 Dynamic
 Insightful

As teams move their initial ideas and prompts into PoCs and put They are beginning to explore techniques to systematically This stage represents a real achievement, they have architected The system they have built is working well and user expectations Value gained from data is disruptive. Data unlocks opportunities
the models through the paces, the results begin to feel a little leverage their data to improve the performance of the models. their data in a way that model performance is consistent. That are rising, it becomes clear that the system needs to be dynamic, by finding new patterns, insights, and capabilities. The system
less magical. They start to see results that aren’t consistent and/ As they expand their examples and use cases, they start to see said, staying at this stage requires active vigilance. Many incorporating data in a much quicker cadence. enables new, innovative use cases.
or don’t make sense. that their model performs inconsistently. organizations will not need or aspire to go beyond this stage.
Getting Accurate Results from Models Getting Accurate Results from Models Getting Accurate Results from Models Getting Accurate Results from Models Getting Accurate Results from Models
Starting with off-the-shelf models, they begin modifying prompts to improve quality, accuracy, and Experimenting with techniques for augmenting GenAI models, such as RAG. Architecting their data for consistent performance from models. Refining automated data pipelines to provide up-to-date data and avoid outdated results. Organizations are moving beyond accuracy and are trying to create tools that support discovering new
consistency and they see what feels like random improvements. insights and creative processes.
Data
Refine the Model with Data Refine the Model with Data Refine the Model with Data Refine the Model with Data Refine the Model with Data
Not aware that data is required at this stage. Investigating the data they have and exploring the efficacy of their data to improve result quality. Updating the data manually as they build more automated data pipelines. Building pipelines that ingest and expunge data dynamically. This will depend heavily on the context, it could involve adding more sources of data or modalities of data.
Challenges Challenges Challenges Challenges Challenges
They get inconsistent results that are not tailored to their scenario. Accuracy is improving, however more structured data is required to deliver on additional scenarios. Harmonizing and scrubbing the increasing number of sources and complexity of the data requires More fully automated processes for ingesting new data require more evaluation infrastructure to build trust, Tailoring and curating the data to provide disruptive value, they are looking to leverage data to unlock new
maintenance and enhancements. there is now a lot more moving parts. opportunities and innovative use cases.
Viability
 Validating
 Verifying
 Detecting
 Forecasting

They are evaluating the viability of their interactions with the They are validating the general efficacy of their system. At the Reaching and maintaining this level is a rare and monumental They are now looking to detect when customer incidents happen Teams are looking to forecast incidents before they happen, this
model. At the start of this stage, evaluating the success of non- start of this phase, teams feel overwhelmed both by the difficulty achievement. Teams feel much more confident in their system, as with the system. These events are rare, but critical to catch when can mean using trends like weather or emerging phenomena to
deterministic outputs feels like a new and daunting task. in testing non-deterministic outputs and with the number of they are verifying that it is functioning correctly while deployed the system reaches a large enough scale. generate novel tests for the system.
facets of the content to test (e.g., tone, accuracy, voice). and testing for regressions.
Evaluating GenAI Responses Evaluating GenAI Responses Evaluating GenAI Responses Evaluating GenAI Responses Evaluating GenAI Responses
Developers are manually evaluating responses from GenAI models as they are developing them. As teams begin to formalize their testing, they narrow their focus on ways to evaluate accuracy. Teams start developing a matrix of different evaluators. Some of these will be traditional ML/NLP Maintaining and updating tests as new issues arise. Adding additional tailored evaluators based on experience and future trends.
evaluations, while others will be specific to their system and use case.
Evaluation and
Monitoring User Interactions Monitoring User Interactions Monitoring User Interactions Monitoring User Interactions Monitoring User Interactions
No activity around monitoring yet. Building GenAI specific monitoring components to track the latency and cost of the models. Conducting Automatically gather user success metrics and do post-hoc investigations of poor results of their models. Logging more user interactions while scrubbing PII. The key here is setting up early detection of adversarial Correlate outside events with performance of the system.
user interviews and shadowing. attacks or offensive results.
Monitoring
Constructing Test Environment Constructing Test Environment Constructing Test Environment Constructing Test Environment Constructing Test Environment
Individual developers will construct ad-hoc examples of what they believe to be representative use cases for Constructing shared sets of examples, stable test environments, and an informal codification of a successful Adding to tests as new edge cases arise and monitoring specific failures. Less activity here, mostly maintenance and adding test cases. Spin up and generate new test environments based on emerging phenomena.
the models and systems. outcome.
Challenges Challenges Challenges Challenges Challenges
Evaluating non-deterministic, unstructured data requires a paradigm shift in thinking for developers. It is unclear how to programmatically test the accuracy of GenAI content and they rely on a standardized set Finding the right set of metrics is a non-obvious process, having numerous evaluators means there are a lot This stage deals with trying to detect unknown unknowns and requires a high degree of fluency and This is an unstructured space to evaluate, few teams will find this effort worthwhile.
of manual tests that can take upwards of a week to complete. of false positives and it gets easier to ignore test failures. creativity to create these test systems.
Fragile
 Sustainable
 Reusable
 Repeatable
 Hardened

They begin this stage experimenting with different tools and They now have a stack that is working for their PoC. The The organization is looking for a way to leverage the work of the As they start this stage, they first realize that each project is Organizations start to notice adversarial attacks from users and
tech stacks. They are frustrated with getting everything to work development team is growing and needs a more sustainable first teams to come to GenAI. They are primarily looking at ways taking different approaches and it feels a bit chaotic. They realize problematic hallucinations/results from the models.
and confused by the numerous new concepts they are process. But, they made a lot of decisions they didn’t understand to reuse different assets at this point. that the myriad approaches are beginning to weigh down the
encountering. They just want to get something to work. because it was frantic to get something working. organization and make their GenAI approach unwieldy.
Defining Tech Stack Defining Tech Stack Defining Tech Stack Defining Tech Stack Defining Tech Stack
Making a lot of decisions about the tech stack with relatively low amounts of information. They gravitate They retrace their steps and be more methodical in their stack choices. They may try out different tools or No new activity. Different teams come together and debate the merits of the different approaches and tools. They establish Teams create new layers in their existing stack to deal with these emerging phenomena.
towards tutorials/examples that get them up and running quickly. techniques. a common set of components and tools.
Platforms
Building for Reuse Building for Reuse Building for Reuse Building for Reuse Building for Reuse
No activity. No activity. The first thing they look at is creating a shared data pipeline/layer. They will also start looking at which The AI Platform team begins to create abstractions and wrappers for the different models, they build cost- No new activity.
models can be reused. back mechanisms to assign usage to different cost centers or customers.
Onboarding New Developers Onboarding New Developers Onboarding New Developers Onboarding New Developers Onboarding New Developers
No activity. They are now documenting and standardizing the onboarding process for new developers. Not much activity here, onboarding will get easier as a side-effect of reusable layers. Different teams are able to spin up new GenAI products via self-service. No new activity.
Challenges Challenges Challenges Challenges Challenges
When first working with GenAI there are a lot of new concepts and it can feel like a house of cards, the As they try to reproduce and rebuild their stack they break things which requires tinkering to get it working Creating reusable data layers and models can be difficult, tracking which team is using which models and Maintaining this stage takes a lot of work. The AI Platform team will need to incorporate new technologies/ Staying ahead of new attack vectors is difficult.
decisions they make at these early stages can either paint them into a corner or serve as a launching pad. again. tracing costs is a challenge. models, evolve the wrappers for the models as new techniques arise, and respond to new needs.
Informal
 Structured
 Standardized
 Refined
 Societal

Organizations that are new to GenAI do not have much Formal structures are starting to take shape and AI roles are Many organizations will not aspire to go beyond this stage. They Organizations are more adaptive and preemptive in their These organizations are leaders and their policies have societal
experience with AI and lack existing structures. Not all established. are aware and active in responsive governance. governance at this stage. Their procedures and policies impact level impact.
organizations start here if they have previous AI experience.

 their industry.
Defining Formal Governance Structures Defining Formal Governance Structures Defining Formal Governance Structures Defining Formal Governance Structures Defining Formal Governance Structures
No formal governance structures, organizations respond to problems with ad-hoc processes. Basic documentation is available and AI roles have been established. Formal processes are standardized across the company. Metrics are implemented for all GenAI processes and standards across the company. They have flexible Global standards and regulatory guidelines are created.
policies.
Governance
Privacy and Security Privacy and Security Privacy and Security Privacy and Security Privacy and Security
Basic privacy and security measures are implemented. Basic privacy and security measures are implemented. Basic safety testing is underway. Rigorous testing for reliability and safety. Privacy and security measures are implemented. Continues improvements and monitoring of incidents. R&D investments in responsible GenAI/AI practices.
Fairness and Bias
Fairness and Bias Fairness and Bias Fairness and Bias Fairness and Bias
Global community engagements with users in affected groups.
Little consideration of fairness and bias of models. Minimal accessibility features have been implemented, responsively mitigating instances of bias as they Systematic approach to identify and mitigate bias. GenAI systems are inclusive accessible to all user groups. Monitoring for emerging biases in their system.
arise.
```

---

## GenAI Intelligent Apps - Customer segments
**Arquivo original:** `GenAI Intelligent Apps - Customer segments.pdf`
**Texto extraído:** 2,229 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Strategic approaches
(Gen)AI Supported​
 (Gen)AI Differentiated​
 (Gen)AI First​

Leveraging GenAI/AI to enhance Leverage GenAI/AI to differentiate GenAI/AI is their core business
their core business​ their core business​
Problem selection
 Problem selection
 Problem selection

Selectively integrating GenAI into existing products and services.
 Finding ways to augment their existing lines of business to stay Creating new revenue streams and disrupt existing markets with
ahead of competitors.​
 GenAI/AI.​

Targeted use cases

Targeted use cases
 Targeted use cases

Approach unknowns inherent to GenAI with caution. Focus on
controllable use cases to mitigate the risks. Create internal-facing Customer-facing GenAI components that offer unique features These organizations are built around GenAI/AI from the ground up.
applications, carefully exploring the boundaries.
 that are key to attracting and maintaining customers.​
 They are trailblazers in developing new models or in ways to
leverage these models​.

Talent
 Talent

Talent

Leverage existing talent and invest in training. ​ Wide-spread AI talent and a collaborative culture, adopting
GenAI is not terribly difficult for these organizations.​
 AI First organizations hire top GenAI/AI talent. ​

Speed to market

Speed to market
 Speed to market

Balance speed with caution.

Maintaining a rapid release cadence is key. ​
 Speed to market is crucial for AI First organizations.​

Value generation

Value generation
 Value generation

Cost-saving as a primary motivator for GenAI. While not as flashy,
these apps have existing data and concrete benefits to the GenAI components that offer unique features, brand loyalty, and GenAI/AI is the sole driver of revenue. Development of new revenue
company.​
 market positioning. ​
 streams through innovative AI-driven products and services.​

Segment size
 Segment size
 Segment size

AI Supported companies are the largest population of customers There are a smaller number of AI Differentiated companies at AI First companies are the smallest of all three segments.
from our recruiting pool.​ this point, but numerous companies have the aspiration of
migrating from AI Supported to AI Differentiated.
```

---

## Project Trailblaze - Data
**Arquivo original:** `Project Trailblaze - Data.pdf`
**Texto extraído:** 64 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Project Trailblaze

Large scale qualitative study
```

---

## Project Trailblaze
**Arquivo original:** `Project Trailblaze.pdf`
**Texto extraído:** 512 caracteres

### Conteúdo Completo

```text
=== PAGE 1 ===
Project Trailblaze

Large scale qualitative study
60 customers responsible for intelligent app development 
Cloud Native and Traditional Enterprise 
Must have an app in or near deployment ​


We meticulously screened more than 1500 customers to find 60 customers that fit
the profile ​


We gathered over 150 hours of data 
1:1 inter views 
Focus group activities ​


Prior to Project Trailblaze we conducted research with ~150 customers in all stages
of their intelligent app development journey​
```

---
