/* Beginner-first expanded reading, fictional worked scenarios and job applications. */
const courseV3 = [
  {
    "start": [
      "Imagine using an app for the first time",
      "You tap Join and expect the app to remember your booking tomorrow. A static web page could display a button but cannot reliably coordinate two independent people booking the same match. We need a program that receives requests, checks shared state and changes it safely. A server is simply a computer running software that responds to requests; a database is organised storage. Your browser is a client. A network connects them. The client can crash or disconnect at any moment, which is why the server must own the durable outcome.",
      "A useful analogy is a restaurant reservation: the menu is the interface, the waiter carries a request, the reservation desk checks its rules and the reservation book records the result. The waiter is not the authority on availability. Real systems can combine several of these roles on one computer or distribute them across many."
    ],
    "deeper": [
      "Understand a request in detail",
      "HTTP is a shared language for requests and responses. The URL identifies a resource; the method signals the intended action; headers carry metadata such as the content type and credentials; the body can carry values. The response includes a status and often structured data. An endpoint is a particular combination of method and path. GET /matches/42 may read a record while POST /matches/42/join asks the service to create a membership.",
      "Authentication asks who you are. Authorisation asks whether you are allowed to act. Validation asks whether the requested operation makes sense. All three are distinct. A signed-in user can still lack permission or submit invalid data. A frontend check is useful for instant feedback but cannot replace backend enforcement."
    ],
    "job": "For a Jira-like enterprise workflow, an issue may be created through a form, automation or API integration. As PM, list entry points and ensure required fields, permissions and error handling are consistent. Ask engineering which service owns the state and how they handle concurrent writes. In discovery, map user intent to the system state; in refinement, specify API/error behaviour and edge cases; in launch, instrument successful creates, conflict rates and retry outcomes.",
    "persona": "A teammate creating and assigning a work item from a Jira-style interface.",
    "jtbd": "When I identify work that needs attention, I want to record it and assign it reliably, so my team can act without losing or duplicating the work.",
    "journey": [
      [
        "Discover",
        "Teammate identifies a bug",
        "Open Create from the workspace",
        "No draft is committed"
      ],
      [
        "Enter",
        "Describe the issue and choose project",
        "Frontend captures fields and validates obvious mistakes",
        "Draft remains editable"
      ],
      [
        "Submit",
        "Press Create",
        "API receives request and checks identity, permissions and fields",
        "Pending"
      ],
      [
        "Commit",
        "Wait for a result",
        "Service writes the issue and returns an identifier",
        "Created or rejected"
      ],
      [
        "Recover",
        "Open the issue or fix a problem",
        "UI confirms success or displays a specific error",
        "Authoritative outcome"
      ]
    ],
    "worked": "Suppose the user types a title and selects a project. The browser sends a request with both values. If a required field is absent, return a field-level error and preserve the draft. If the project permission has changed, reject the request even if the form previously showed the project. If creation succeeded but the response was lost, a retry strategy must avoid a second issue. Draw a sequence diagram with Browser, API, Service and Database as columns; label each message and response, including the failure path.",
    "strength": "A sequence diagram exposes responsibilities, handoffs and missing states before implementation. API contracts make client/server teams agree on the same inputs and outcomes.",
    "weak": "A simple diagram hides distributed services, queues, failures and timing. Public Jira API documentation describes its external contract, not private implementation. A browser mock cannot prove concurrency safety.",
    "when": "Use this method for new workflows, integrations, permissions and bugs spanning multiple systems. Ask an engineer to validate assumptions; use API documentation and authorised logs rather than inventing internals.",
    "summary": [
      "An interface displays intent; backend logic enforces rules; the database records authoritative state.",
      "API contracts define communication, not a fixed internal architecture.",
      "Authentication, authorisation and validation are different checks.",
      "Always design success, pending, invalid, conflict and retry states."
    ],
    "check": [
      "Two browsers see one remaining slot. Where must capacity be checked?",
      "The authoritative backend/database operation must enforce capacity atomically; frontend validation alone cannot prevent a race."
    ]
  },
  {
    "start": [
      "Why an app can work and still feel broken",
      "A service can be technically online while users wait ten seconds or fail to complete a booking. Reliability means the service can deliver the promised outcome under expected conditions. Latency is time to complete one operation, throughput is operations completed per unit time, and availability measures successful service over a defined interval. They are related but different: a fast endpoint can still reject most requests.",
      "Consider 20 requests: 19 take 100 ms and one takes five seconds. The average is 345 ms, yet one person waits five seconds. Percentiles help reveal the tail of a distribution. Measure the complete user action as well as individual service calls; a screen can be slow due to network or rendering even when a server is healthy."
    ],
    "deeper": [
      "Capacity, load and failure patterns",
      "Servers have finite processing capacity. As incoming work approaches capacity, queues and response times can grow rapidly. Horizontal scaling adds instances; vertical scaling increases resources per instance. Neither automatically fixes a slow database or a shared bottleneck. A cache avoids repeated expensive reads. A queue can defer work, separating acceptance from completion. A circuit breaker can stop repeatedly calling a failing dependency.",
      "A cache hit means a usable copy was found. Cache miss means the original source is needed. If a service can process 400 reads/s and receives 1,000 reads/s, a 70% hit rate yields roughly 300 backend reads/s in a simplified steady-state model, leaving 100 reads/s headroom. But if cache entries expire simultaneously or traffic bursts, the model can fail. Rate limiting, backoff and monitoring provide additional protections."
    ],
    "job": "For an enterprise workflow or API integration, ask for current p50/p95 latency, error rate, and capacity during peak usage. Define the user-facing SLO with engineering: e.g. 95% of successful search responses under 1 second over a specified window. Discuss freshness requirements and what actions may be asynchronous. Include a rollback threshold and monitoring owner in your rollout plan. Never interpret availability as merely whether a server is up.",
    "persona": "An integration administrator importing many work items into Jira Cloud.",
    "jtbd": "When migrating a backlog, I want the import to finish reliably and report what succeeded, so I can trust the migrated data and retry failures safely.",
    "journey": [
      [
        "Configure",
        "Choose source and project",
        "Validate mappings and permissions",
        "Ready"
      ],
      [
        "Start",
        "Submit batch",
        "Queue accepted work and issue progress ID",
        "Pending"
      ],
      [
        "Process",
        "Check progress",
        "Workers call service within rate limits",
        "Some items may succeed"
      ],
      [
        "Throttle",
        "See delay instead of failure loop",
        "429 response triggers controlled backoff",
        "Deferred"
      ],
      [
        "Finish",
        "Review results",
        "Show created, failed and retryable items",
        "Reconciled"
      ]
    ],
    "worked": "Illustrative import: 1,000 work items, a hypothetical safe processing rate of 20 items/s, and a 10-second throttling pause. The theoretical minimum processing time is 50 seconds plus the pause = 60 seconds, ignoring overhead. If the service returns Retry-After, respect it rather than sending a second batch. Record stable item identifiers to prevent duplicate imports on retry. Show completed/total and item-level failure reasons. Jira documents rate limiting; these numbers and queue design are teaching assumptions, not its actual limits.",
    "strength": "Capacity models and SLOs turn vague performance complaints into measurable decisions. Caching, backoff and queues can reduce load and improve reliability.",
    "weak": "Steady-state arithmetic ignores bursts, cache invalidation, shared dependencies, regional variance and retries. A high hit rate may conceal stale data. Percentiles from different services cannot simply be added.",
    "when": "Use for performance regressions, integrations, expensive endpoints and launch readiness. Confirm with production telemetry and engineering load tests.",
    "summary": [
      "Latency, throughput and availability measure different things.",
      "Tail percentiles reveal slow experiences hidden by averages.",
      "Cache noncritical reads; recheck authoritative writes.",
      "Design retries, rate limits, monitoring and recovery together."
    ],
    "check": [
      "A timeout occurs after a payment request. Does that prove the payment failed?",
      "No. The write might have succeeded before the response was lost. Check authoritative status and retry idempotently."
    ]
  },
  {
    "start": [
      "What is a product metric?",
      "A product metric is a numerical description of a defined behaviour or state. It is not simply a number on a dashboard. Suppose a collaborative app has 100 new signups and 30 invite a teammate within seven days. Activation is 30% only if inviting is your agreed activation event, the 100 users are eligible and all have had seven days to act. Changing the denominator changes the meaning.",
      "A raw event is a record that something happened, usually with an event name, timestamp, entity ID and properties. For example: project_created, user_id=123, project_id=42, platform=mobile. Instrumentation is designing and collecting those records. Missing or duplicated events can make a perfect query give a misleading answer."
    ],
    "deeper": [
      "Build SQL from a spreadsheet mental model",
      "A relational table is like a spreadsheet with rows representing records and columns representing attributes. SQL is a language for asking questions of tables. FROM users selects the dataset; WHERE signup_date >= a start date filters rows; GROUP BY device groups similar rows; COUNT(*) counts records; AVG(activated) averages binary activation values. A JOIN connects records through a key, such as user_id. Before joining, ask whether there are one or many records for each key.",
      "Start with a count and inspect a few rows, then add filters and grouping. For one user with three bookings and another with none, an INNER JOIN returns three rows for the first and none for the second. A LEFT JOIN returns four rows including the unmatched user. Counting rows is not the same as counting distinct users. Define numerator and denominator independently when necessary."
    ],
    "job": "For a Jira onboarding initiative, create a metric tree: signups → project creation → first issue → teammate invited → repeat collaboration. Agree on event names, eligibility and observation windows with analytics and engineering. Independently query a segment before asking an analyst for deeper causal work. In a PRD, specify events, properties, trigger points and QA tests; verify the events in an authorised environment after launch.",
    "persona": "A newly registered team administrator trying to set up collaborative work.",
    "jtbd": "When setting up a workspace, I want to create a useful project and invite my team, so we can start collaborating quickly.",
    "journey": [
      [
        "Arrive",
        "Sign up",
        "signup event with eligible user ID",
        "1,000"
      ],
      [
        "Set up",
        "Create project",
        "project_created",
        "600"
      ],
      [
        "Activate",
        "Invite teammate",
        "teammate_invited within window",
        "300"
      ],
      [
        "Return",
        "Use project again",
        "meaningful return event",
        "Measure mature cohort"
      ]
    ],
    "worked": "With 1,000 eligible signups, 600 create projects and 300 invite teammates: 60% create, 50% of creators invite, 30% overall invite. If mobile is 25% activation and desktop 75% in an eight-user toy sample, inspect counts and event quality before attributing friction to mobile. Compare signup channels and cohort maturity. Write SELECT device, COUNT(*) AS n, AVG(activated) AS rate FROM users GROUP BY device; interpret each result as a sample proportion. Next, review mobile task recordings with consent and form a testable hypothesis.",
    "strength": "Funnel analysis locates the stage where people drop out; cohort analysis keeps time comparisons meaningful; SQL enables reproducible independent investigation.",
    "weak": "Events can be missing or duplicated, users may skip stages, joins may inflate counts and segment differences may reflect confounding. Small samples are noisy. A funnel identifies where, not necessarily why.",
    "when": "Use for metric regressions, onboarding, adoption and retention. Pair quantitative results with qualitative discovery and experiments for causal decisions.",
    "summary": [
      "Define entity, event, denominator and time window first.",
      "Step conversion and overall conversion answer different questions.",
      "Check join cardinality, duplicate events and missing data.",
      "Compare mature cohorts and avoid causal claims from correlations."
    ],
    "check": [
      "300 users invite out of 600 project creators and 1,000 signups. Which rate measures the end-to-end funnel?",
      "30% = 300/1,000. The 50% rate measures only the invite step among creators."
    ]
  },
  {
    "start": [
      "Why a before/after comparison can mislead",
      "Imagine changing onboarding in December and seeing activation increase in January. Was the design responsible, or did a new advertising campaign bring different users? A confounder is another factor related to the exposure and outcome that can distort an observational comparison. Random assignment makes groups comparable in expectation, so differences can more credibly be attributed to treatment, assuming the experiment is implemented properly.",
      "Control sees the existing experience; treatment sees the candidate. An experiment unit is the entity assigned (user, team or organisation). For collaboration products, users in the same team may affect one another, so team-level assignment may be more appropriate. The choice affects sample size, variance and analysis."
    ],
    "deeper": [
      "From hypothesis to uncertainty",
      "Start with a directional hypothesis such as: showing a sample project increases first-project creation because it reduces blank-state uncertainty. Specify eligible users, allocation, outcome window, primary metric, guardrails, minimum detectable effect (smallest worthwhile change), planned sample and duration. Statistical significance is not business importance. An interval describes uncertainty around the estimate, not the probability a fixed parameter lies inside a specific frequentist interval.",
      "In a large independent two-group example, standard errors shrink roughly with the square root of sample size. Four times as many comparable observations can halve sampling uncertainty. Check the assignment ratio and event instrumentation before interpreting results. Repeated peeking can inflate false positives; use a preplanned fixed horizon or an appropriate sequential method. Avoid treating exploratory subgroup findings as confirmatory."
    ],
    "job": "Write an experiment brief before engineering starts: target audience, trigger, randomisation unit, expected behavioural mechanism, primary outcome, guardrails, sample-size assumptions, stopping rule and rollout decision. Ask analytics to review design and statistics, particularly team-level experiments. Present absolute lift, relative lift, confidence interval, practical value, data quality and risks to stakeholders—not just 'winner' or a p-value.",
    "persona": "A new workspace admin deciding whether to create a project from a blank screen or starter template.",
    "jtbd": "When opening a new workspace, I want to understand how to get started without guessing, so I can reach useful work faster.",
    "journey": [
      [
        "Eligible",
        "First workspace visit",
        "Assign eligible organisation",
        "Control/treatment"
      ],
      [
        "Expose",
        "See blank or guided setup",
        "Record variant exposure",
        "Verify assignment"
      ],
      [
        "Act",
        "Create first project",
        "Record project creation within window",
        "Primary metric"
      ],
      [
        "Check",
        "Request help or abandon",
        "Capture support and errors",
        "Guardrails"
      ],
      [
        "Decide",
        "Use product normally",
        "Analyse after planned window",
        "Roll out / iterate / stop"
      ]
    ],
    "worked": "Illustrative experiment inspired by Microsoft’s public experimentation practice: control 400/2,000 = 20%; treatment 460/2,000 = 23%. Absolute lift = 3 percentage points; relative = 15%. Approximate large-sample independent interval is 0.45–5.55 percentage points. Assume support-contact rate also rises from 2% to 4%, above a pre-agreed 3% limit. Recommend investigate and revise rather than fully launch. Validate randomisation and instrumentation first; these are invented numbers, not Microsoft results.",
    "strength": "Randomised tests can estimate causal impact, quantify uncertainty and test design at scale. Guardrails make undesirable side effects visible.",
    "weak": "Requires sufficient traffic, reliable telemetry and appropriate randomisation. Interference, novelty effects, multiple testing and unrepresentative eligibility can bias decisions. Not every strategic choice is experimentable.",
    "when": "Use when an intervention is testable, measurable and ethically acceptable. For low-traffic or irreversible changes, use discovery, pilots and staged rollout instead.",
    "summary": [
      "Random assignment supports causal inference under assumptions.",
      "Absolute lift and relative lift are not interchangeable.",
      "Set sample, duration, outcomes and guardrails in advance.",
      "Check validity, uncertainty and practical value before shipping."
    ],
    "check": [
      "Activation improves but a critical guardrail breaches its threshold. Should the test automatically ship?",
      "No. Investigate the harm and make a decision against the agreed release criteria."
    ]
  },
  {
    "start": [
      "How a subscription business earns money",
      "A one-time purchase creates revenue once. A subscription creates recurring revenue while the customer continues paying. Monthly recurring revenue (MRR) normalises recurring subscription amounts to a monthly basis. An annual $1,200 subscription is often $100 MRR, even if the cash arrives upfront. Revenue recognised for accounting and cash collected are different from MRR. ARR annualises the recurring run rate; it is not a guarantee of future sales.",
      "A business pays costs to acquire and serve customers. Gross profit subtracts direct delivery costs, while operating profit also accounts for expenses such as R&D, sales and administration. A PM should understand the specific definitions used by their finance team rather than assuming all companies calculate metrics identically."
    ],
    "deeper": [
      "Follow the money using a bridge",
      "Imagine 100 customers each paying $100 monthly: $10,000 MRR. Ten new accounts add $1,000, five existing accounts upgrade by $50 each ($250 expansion), two cancel ($200 churn), and three downgrade by $20 ($60 contraction). Ending MRR = $10,990. For the existing cohort alone, NRR = (10,000+250−200−60)/10,000 = 99.9%. GRR = 97.4%. New revenue can conceal shrinking existing revenue.",
      "CAC is acquisition spend per acquired customer over a consistent cohort and attribution basis. Simple payback divides CAC by monthly gross profit per customer. Lifetime value estimates future contribution, requiring assumptions about churn, expansion and margin. With $100 monthly revenue, 70% margin and $350 CAC, simple payback is 5 months. A constant-churn LTV model is fragile if retention changes over time."
    ],
    "job": "Ask finance which commercial metric your product area can influence: paid conversion, seats, expansion, retention or cost to serve. For an enterprise collaboration feature, model incremental paid adoption and expansion rather than claiming all usage becomes revenue. Create low/base/high assumptions, validate them with pricing and finance partners, and include support, infrastructure and AI inference costs. Define a metric tree connecting user outcomes to commercial drivers.",
    "persona": "A workspace admin whose team needs more advanced automation as its usage grows.",
    "jtbd": "When repetitive work grows, I want a plan that offers enough automation and predictable cost, so my team can scale without manual effort.",
    "journey": [
      [
        "Discover",
        "Hit a plan limit",
        "Show usage and relevant upgrade options",
        "Potential demand"
      ],
      [
        "Evaluate",
        "Compare plans",
        "Explain differences and total price",
        "Conversion intent"
      ],
      [
        "Subscribe",
        "Choose paid plan",
        "Billing creates subscription",
        "New MRR"
      ],
      [
        "Adopt",
        "Use automation",
        "Track eligible feature usage and service cost",
        "Gross margin"
      ],
      [
        "Renew",
        "Decide whether to expand or cancel",
        "Measure expansion, contraction and churn",
        "NRR/GRR"
      ]
    ],
    "worked": "For a hypothetical SaaS automation plan, 1,000 eligible accounts see the offer, 100 upgrade at $20/month, generating $2,000 incremental MRR. If direct serving cost is $7/account/month, incremental gross profit is $1,300 monthly (65% gross margin on that increment), before fixed costs. If 20 of the upgraded accounts subsequently cancel the add-on, MRR falls $400. Compare against the existing paid cohort, estimate cannibalisation, and check whether upgrade prompts harm core task completion.",
    "strength": "MRR bridges isolate sources of growth. Retention and unit economics reveal whether adoption creates sustainable value.",
    "weak": "Metrics depend on consistent accounting, attribution and cohort definitions. Simplified LTV assumes stable churn and margins; averages can hide costly segments. Revenue impact is not automatically causal.",
    "when": "Use for pricing, packaging, monetisation, retention and paid feature investment. Partner with finance for official reporting and validate causal assumptions.",
    "summary": [
      "MRR is a recurring run rate, not cash or accounting revenue.",
      "NRR includes expansion but excludes new customers; GRR excludes expansion too.",
      "Margin and cost to serve matter alongside revenue.",
      "Model assumptions and avoid claiming all usage is incremental revenue."
    ],
    "check": [
      "A $10k starting cohort expands $2k and churns $1k, with $3k new business. What is NRR?",
      "110% = (10+2−1)/10; exclude the $3k in new business."
    ]
  },
  {
    "start": [
      "What does 'worth building' actually mean?",
      "A product opportunity is a chance to create meaningful value for a user and the business. An investment is a commitment of scarce time and money to pursue it. A business case connects an unmet need to a measurable benefit, estimates the costs and risks, and compares it with alternatives. It is not a guarantee, and it should make clear which assumptions need validation.",
      "TAM is the total addressable market under a stated definition, SAM the portion your offering and distribution can serve, and SOM the portion realistically obtainable. For a feature in an existing product, it may be more useful to estimate eligible users directly rather than cite a large industry TAM."
    ],
    "deeper": [
      "Start small and build up",
      "Suppose 50,000 eligible accounts, 20% experience the pain, 25% of those would adopt, and adoption generates $40 yearly contribution. Expected adopters = 2,500; contribution = $100,000/year. Each multiplication is a hypothesis. If adoption among affected users is half the estimate, contribution halves. Use a low/base/high table; do not multiply several optimistic percentages and call the output certainty.",
      "Separate one-time build cost, recurring fixed cost, variable cost, ramp-up, cannibalisation and opportunity cost. Simple payback is initial investment divided by positive periodic net contribution; with $60,000 build cost and $5,000 monthly net contribution it is 12 months at steady state. It ignores the time value of money and revenue ramp. Finance may use discounted cash flows for larger decisions."
    ],
    "job": "In quarterly planning, write a one-page investment memo for a proposed feature: customer problem, target population, evidence, adoption assumptions, commercial or operational impact, team effort, dependencies, risks and stage gates. Ask finance to validate cost estimates and engineering to estimate effort ranges. For internal productivity work, translate time saved into capacity only if you can justify realised savings; not every minute saved becomes cash.",
    "persona": "An enterprise project lead deciding whether to adopt a new bulk-edit feature.",
    "jtbd": "When updating many work items, I want to make changes in one reliable operation, so I can avoid repetitive manual edits and mistakes.",
    "journey": [
      [
        "Identify",
        "Repeat manual edits",
        "Measure eligible jobs and pain",
        "Problem evidence"
      ],
      [
        "Prototype",
        "Try bulk edit on sample",
        "Observe success and errors",
        "Adoption evidence"
      ],
      [
        "Adopt",
        "Use feature at scale",
        "Measure completed bulk jobs",
        "Usage"
      ],
      [
        "Value",
        "Save time and reduce mistakes",
        "Estimate contribution or capacity",
        "Benefit"
      ],
      [
        "Decide",
        "Evaluate rollout",
        "Compare cost, risks and alternatives",
        "Investment decision"
      ]
    ],
    "worked": "Illustrative example: 10,000 eligible admins, 30% face frequent bulk edits, 40% adopt, saving two hours/month each. That is 2,400 hours/month of potential time saved, not guaranteed cash. If validated business value is $15 per adopter per month, incremental value is $18,000/month. With $90k build and $3k monthly ongoing cost, steady-state payback is six months ($90k/$15k). At 20% adoption among affected admins, value halves to $9k and payback becomes 15 months. Pilot to verify frequency, adoption and value before committing.",
    "strength": "Bottom-up models show assumptions transparently; sensitivity highlights the highest-risk drivers; stage gates avoid committing all resources upfront.",
    "weak": "Estimates may overstate eligibility, incremental value and adoption. Simple payback ignores timing and discounting. Opportunity costs and intangible benefits can be difficult to quantify.",
    "when": "Use for roadmap investment and comparing alternatives. Use ranges, primary evidence and finance review, not invented precision.",
    "summary": [
      "Size eligible opportunity from evidence, not just a large TAM.",
      "Separate contribution, recurring costs and upfront investment.",
      "Compare scenarios and alternatives.",
      "Set evidence thresholds that can reverse an investment decision."
    ],
    "check": [
      "If adoption halves, will steady-state payback necessarily double?",
      "Not necessarily. Fixed recurring costs can make net contribution fall by more than half; recompute the entire model."
    ]
  },
  {
    "start": [
      "AI from first principles",
      "Software can follow explicitly written rules, such as 'reject if capacity is full'. Machine learning instead fits patterns from examples, then uses those patterns to make predictions or generate output. A large language model learns patterns across text and other training inputs and generates token sequences given a context. A token is a chunk of a word or symbol, not always one word. It does not have automatic access to every company document or guarantee factual truth.",
      "Training changes model parameters; inference runs a trained model to generate an output. Prompting changes the input instructions, not the model weights. Fine-tuning adjusts weights on examples and can improve specific behaviours, but fresh factual knowledge is often better supplied through retrieval or tools."
    ],
    "deeper": [
      "What retrieval adds",
      "A document search pipeline stores or indexes documents, splits large texts into chunks, and retrieves relevant material. Embeddings are numerical representations that can place related text near each other in a vector space. Similarity search can retrieve 'reschedule booking' when the question says 'move my match'. Keyword search may be better for exact identifiers. Hybrid retrieval combines techniques. A model sees selected passages in its context and writes an answer; citation support must be verified.",
      "A tool call lets the model propose a structured operation, but application code must validate and authorise it. The model is not a security boundary. Distinguish reading from writing: a get_match_status call reads trusted data; a cancel_match call changes state and should enforce permissions, product rules and appropriate confirmation. A retrieved document can contain malicious instructions; treat it as data, not trusted command."
    ],
    "job": "For a workplace AI assistant, choose the user problem before the model. Decide whether exact rules, retrieval, classification, summarisation or a tool-enabled workflow is necessary. Specify source ownership, freshness, access controls, citations and a fallback for unsupported questions. Ask engineering how retrieval is evaluated and how tool actions are authorised. Work with legal/security on allowed data; never use confidential material in an unauthorised external AI service.",
    "persona": "An employee searching a company knowledge base for a policy or workflow answer.",
    "jtbd": "When I need to complete an unfamiliar process, I want a trustworthy answer grounded in the relevant policy, so I can act without searching dozens of documents.",
    "journey": [
      [
        "Ask",
        "Enter a natural-language question",
        "Check session and route query",
        "Intent"
      ],
      [
        "Retrieve",
        "Wait for relevant sources",
        "Search authorised document chunks",
        "Evidence"
      ],
      [
        "Generate",
        "Receive an explanation",
        "Pass context to model; draft answer with citations",
        "Candidate"
      ],
      [
        "Verify",
        "Read sources or clarification",
        "Check grounding; show uncertainty",
        "Trust"
      ],
      [
        "Act",
        "Follow procedure",
        "Optional authorised tool action",
        "Outcome"
      ]
    ],
    "worked": "Illustrative knowledge assistant: question 'Can I change a match after confirmation?' Retrieve an authorised policy chunk saying rescheduling requires both players’ consent. Generate a concise answer and cite the policy. If retrieval produces only a cancellation policy, say the evidence is insufficient rather than infer rescheduling rules. For a live change, fetch trusted match state and invoke a separate validated tool only after required consent. Track retrieval recall, citation accuracy and task completion independently.",
    "strength": "RAG can provide up-to-date domain context without retraining; natural-language interfaces can reduce search friction. Tool calls can connect language to real workflows.",
    "weak": "Retrieval misses, outdated sources, access leakage, prompt injection and hallucinations remain possible. More context increases cost and may distract. Models are unsuitable as sole authorities for exact rules.",
    "when": "Use when ambiguity, synthesis or natural language create real value. Prefer deterministic logic for exact policy enforcement and validate AI output.",
    "summary": [
      "Training, prompting, inference and retrieval are distinct.",
      "Embeddings help similarity search; RAG provides evidence before generation.",
      "Tools interact with systems through validated contracts.",
      "Measure groundedness and enforce permissions outside the model."
    ],
    "check": [
      "Can RAG guarantee that every answer is correct?",
      "No. Retrieval can be wrong or incomplete, and generation can still misstate the evidence. Evaluate both separately."
    ]
  },
  {
    "start": [
      "How do you know an AI product works?",
      "Traditional deterministic software often has a specified output for a given input. AI-generated responses may vary, and several answers can be acceptable. An evaluation is a systematic test using representative tasks and clear criteria. A rubric describes what counts as success, such as factual correctness, grounded citations, completeness and safe treatment of sensitive content. Test cases need both routine tasks and difficult edge cases.",
      "A benchmark is a consistent set of tests for comparison; production monitoring measures real-world performance. Neither replaces the other. A model can do well on a benchmark and fail when user language, sources or traffic differ. Separate development examples from held-out evaluation examples to avoid optimising to the test itself."
    ],
    "deeper": [
      "Design a release decision",
      "For 100 test questions, 90 passing means 90% observed success. It is not proof of a true 90% population rate. Inspect failures by category and severity. One privacy leak may matter more than ten stylistic flaws. Use critical guardrails as separate release gates. Human evaluation is valuable for nuanced judgments; automated checks scale for structured criteria, but their agreement with humans must be validated.",
      "If a service receives 100,000 requests per month at an illustrative cost of $0.015 per request, model inference costs $1,500/month before infrastructure and retrieval. p95 end-to-end latency measures slower experiences, including retrieval and tool calls. Compare quality, cost and latency across candidate models, using the same task set. Routing simple tasks to smaller models may help but requires validation."
    ],
    "job": "Write an AI evaluation plan alongside the PRD: representative user tasks, allowed sources, test cases, rubric, severity taxonomy, quality target, critical failure gate, latency and cost budget. Partner with engineering, design, data and security to collect human-rated examples. Define a limited pilot, monitoring dashboard, rollback owner and user feedback path. Do not approve a launch purely on impressive demos or average satisfaction.",
    "persona": "An employee asking an internal assistant to summarise a project and link supporting work items.",
    "jtbd": "When preparing for a status meeting, I want an accurate, permission-safe summary, so I can brief stakeholders without misrepresenting the project.",
    "journey": [
      [
        "Ask",
        "Choose project and request summary",
        "Check authorisation",
        "Eligible"
      ],
      [
        "Generate",
        "Wait for answer",
        "Retrieve permitted work items and generate",
        "Candidate output"
      ],
      [
        "Inspect",
        "Review cited evidence",
        "Validate citations and unsupported claims",
        "Quality"
      ],
      [
        "Feedback",
        "Report incorrect summary",
        "Log privacy-safe feedback",
        "Failure evidence"
      ],
      [
        "Improve",
        "Retry after update",
        "Rerun held-out evaluations and monitor",
        "Controlled rollout"
      ]
    ],
    "worked": "Illustrative release gate: candidate A passes 92/100 cases, p95 1.8s, one private-data disclosure; candidate B passes 89/100, p95 1.5s, zero observed leaks. Gate is ≥90%, p95 ≤2s and zero observed disclosures. Neither passes all gates: block A for the disclosure; improve B’s quality and retest. Estimate cost at projected traffic, inspect failure severity and validate controls before a pilot. Zero observed leaks never proves the true leakage rate is zero.",
    "strength": "Evaluations make AI quality repeatable, measurable and comparable; severity gates prevent averages masking critical harms; staged rollout limits exposure.",
    "weak": "Test sets can be unrepresentative or overfit, automated graders may be biased, human judgments can disagree, and production distributions can shift. Rare failures require additional protections.",
    "when": "Use before model/prompt/retrieval changes and continuously after launch. Combine offline tests, human review and monitoring.",
    "summary": [
      "Define representative tasks and a measurable rubric.",
      "Separate aggregate quality from critical safety gates.",
      "Evaluate cost and end-to-end latency as well as accuracy.",
      "Re-evaluate when the model, prompt, retrieval or user population changes."
    ],
    "check": [
      "A candidate passes quality and latency targets but exposes private content once. What next?",
      "Block release, investigate and fix the permission boundary, then retest; aggregate quality does not override critical risk."
    ]
  },
  {
    "start": [
      "How computers exchange information",
      "An API allows software to request data or operations from another program. HTTP specifies how requests and responses travel. Think of a menu: it lists permitted choices and expected inputs. The API contract is the menu, the request is the order and the response is the result. A JSON object represents named values in a format many languages can read.",
      "A JSON object uses braces and double-quoted property names; an array uses square brackets and holds ordered values. Strings need double quotes, numbers and booleans do not. Example: {\"sport\":\"tennis\",\"capacity\":2,\"isPublic\":true}. JSON is data, not executable JavaScript; functions and trailing commas are not valid JSON."
    ],
    "deeper": [
      "Read an API contract before coding",
      "A documented endpoint usually lists method, path, required headers, authentication, input schema and possible response codes. GET /matches?suburb=Chatswood requests filtered records. POST /matches with a JSON body asks to create one. A response can include status 201 and an identifier. A 401 usually means authentication is missing or invalid; a 403 means authorisation was refused. A 400 signals a malformed or invalid request; a 500 is a server error. Contracts may define more specific error codes.",
      "In Chrome DevTools, open Network, reproduce the problem and inspect the relevant request. Look at request method, path, payload, response and timing. Compare expected with actual. Never copy session cookies, access tokens or confidential payloads to public places. A mock API is useful for learning contracts but cannot prove a real integration works."
    ],
    "job": "For product refinement, ask engineering to share an authorised API specification and walk one request through DevTools in a test environment. Learn to distinguish a frontend display problem, invalid request, permission error and server error. Write bugs with reproduction, expected/actual behaviour, affected scope, timestamp and redacted request ID. For integrations, specify error handling, versioning, retry rules and compatibility.",
    "persona": "An administrator creating a work item via a third-party integration.",
    "jtbd": "When another tool detects an issue, I want it to create a valid work item automatically, so the team can track the problem without manual re-entry.",
    "journey": [
      [
        "Trigger",
        "External tool detects issue",
        "Prepare JSON according to contract",
        "Payload"
      ],
      [
        "Authorise",
        "Integration uses permitted identity",
        "Service checks authentication and access",
        "Allowed / denied"
      ],
      [
        "Validate",
        "Send POST",
        "Check required project and summary fields",
        "Valid / 400"
      ],
      [
        "Create",
        "Receive successful response",
        "Store issue and return identifier",
        "201"
      ],
      [
        "Reconcile",
        "Link work item or show error",
        "Record response; retry only appropriate failures",
        "Traceable"
      ]
    ],
    "worked": "Use a simulated request POST /matches with JSON {\"sport\":\"tennis\",\"capacity\":2}. Expect 201 and a generated identifier. Change capacity to 1 when contract requires ≥2: expect 400 and an actionable validation error. Next remove credentials: expect 401. A valid signed-in account without permission may see 403. Try the mock console in the practice lab, predict each result and compare. This is a simplified contract, not an actual Jira or Matchup endpoint.",
    "strength": "API inspection gives PMs concrete evidence for bug triage, contract design and integration decisions. Mocks allow early testing without a live backend.",
    "weak": "Client-visible traces cannot reveal every server-side cause. Status codes may vary by contract. Mocks omit real permissions, concurrency and latency. Access to production logs may be restricted.",
    "when": "Use for integration discovery, acceptance criteria and debugging in authorised environments. Escalate backend causes with useful evidence.",
    "summary": [
      "HTTP is request/response communication; JSON is structured data.",
      "Read method, path, headers, payload and expected response.",
      "Distinguish authentication, authorisation, validation and server failure.",
      "Use safe test environments and redact credentials."
    ],
    "check": [
      "A request returns 400 for an invalid capacity. Should you repeatedly retry unchanged?",
      "No. Fix the request according to the API contract; unchanged invalid input is unlikely to succeed."
    ]
  },
  {
    "start": [
      "Think of data as product memory",
      "A relational database stores records in tables. A row represents one entity or relationship, and columns describe attributes. For a sports app, a player is an entity, a match is an entity and a membership represents the connection. A primary key uniquely identifies a row. A foreign key references a valid related row. A unique constraint prevents duplicate values or combinations.",
      "A one-to-many relationship means one record can have many related records, such as a workspace with many projects. Many-to-many means many players can join many matches; a membership table records each relationship. Modelling relationships correctly makes permissions, analytics and user-facing behaviour easier to reason about."
    ],
    "deeper": [
      "Code changes are not the same as product releases",
      "Git stores snapshots called commits. Branches let developers work separately; pull requests allow review; automated checks may run on proposed changes. Merging incorporates changes into a target branch. Deploying puts code into an environment. Releasing exposes a feature to customers. Feature flags can separate deployment from release. A rollback may revert code or disable a flag; data migrations may need a forward fix rather than simple rollback.",
      "A schema migration changes database structure or data. To add doubles support, do not assume every old record already has a team column. Add compatible structures, backfill if necessary, deploy code that handles old and new records, then gradually enforce new constraints. Ask how concurrent operations, old clients, analytics and privacy deletion behave through the change."
    ],
    "job": "When specifying a new entity, sketch its attributes and relationships with engineering and design. Define invariants (rules that must always hold), lifecycle states, permissions, retention/deletion and migration needs. Review rollout and flag behaviour during planning. For release decisions, ask what happens to existing users, how you can stop exposure, and how success and data integrity will be monitored.",
    "persona": "A Matchup player joining a doubles match with an existing partner.",
    "jtbd": "When organising doubles, I want the app to preserve correct teams and available spots, so everyone knows who is playing and nobody gets overbooked.",
    "journey": [
      [
        "Create",
        "Choose doubles and start time",
        "Create match capacity 4",
        "Open"
      ],
      [
        "Invite",
        "Send teammate invitation",
        "Create pending relationship",
        "Pending"
      ],
      [
        "Join",
        "Accept a team spot",
        "Validate permissions and atomic capacity",
        "Confirmed"
      ],
      [
        "Change",
        "Cancel or replace player",
        "Update state without invalid duplicates",
        "Reopened"
      ],
      [
        "Release",
        "Existing users see compatible experience",
        "Gradual feature flag; monitor migration",
        "Safe rollout"
      ]
    ],
    "worked": "Illustrative tables: players(id), matches(id,capacity), memberships(player_id,match_id,team,status). Use foreign keys and a unique(player_id,match_id) constraint. A capacity check needs a concurrency-safe operation; a unique constraint alone doesn't prevent four different players competing for two slots. For singles-to-doubles migration, default old matches to capacity 2 and define old client behaviour. Roll out to an internal cohort, validate no overbooking, then expand. If defects appear, disable new doubles creation while preserving existing bookings.",
    "strength": "Schemas expose product rules and relationships; Git and staged release support review, traceability and controlled change.",
    "weak": "A simple schema omits physical storage, scaling and transaction isolation. Migration and rollback can be complex; flags create maintenance burden. Some constraints require more than database uniqueness.",
    "when": "Use whenever a feature adds entities, state transitions, permissions or changes existing data. Review migration and release plans with engineering.",
    "summary": [
      "Model entities and relationships explicitly.",
      "Constraints enforce data rules; capacity needs safe concurrency.",
      "Commit, merge, deployment and release are different.",
      "Plan compatibility, migration, monitoring and rollback."
    ],
    "check": [
      "Does a unique(player_id,match_id) constraint alone prevent overbooking?",
      "No. It prevents duplicate membership pairs; a separate concurrency-safe capacity invariant is necessary."
    ]
  },
  {
    "start": [
      "What product strategy is really for",
      "Strategy chooses how to create value and win against alternatives given limited resources. A market is not everyone who could theoretically use a product. A segment is a group with shared needs or behaviour. Targeting selects one or more segments. Positioning describes why that chosen audience should prefer the product. A good strategy says no to some customers, problems and features.",
      "For example, 'sports app for everyone' is broad and difficult to distribute. 'Find a comparable tennis opponent within 20 minutes of home for a weekend match' identifies a more concrete job. Jobs to be done (JTBD) describes the progress someone wants in a circumstance, not just a demographic or a feature. Explore what people currently do, including messaging friends and clubs."
    ],
    "deeper": [
      "Marketplaces have a special constraint",
      "A marketplace helps two or more groups find and transact with one another. For peer sports matching, the same player can be on either side. A network effect means value can increase as relevant participants join. Liquidity means the probability of a suitable match within a useful time. A large national user base does not guarantee local liquidity because location, sport, skill and availability fragment supply.",
      "Suppose 500 nearby players, 30% available, 20% skill-compatible: 30 expected candidates under an independence approximation. If the 500 are spread across ten non-overlapping areas, the expected local count is three. The real distribution may be correlated and uneven. Track search outcomes, not just signups. A concierge pilot can manually match people while you learn which constraints matter."
    ],
    "job": "In an enterprise PM role, segment customers by meaningful needs such as team size, workflow maturity or admin complexity rather than generic demographics. Identify the primary JTBD and alternatives, articulate a differentiated bet and use evidence to define what is out of scope. In platform or ecosystem products, assess whether partner supply and customer demand reinforce one another; choose outcome metrics rather than registrations alone.",
    "persona": "An intermediate tennis player who has moved suburbs and has no regular opponent.",
    "jtbd": "When I want a competitive weekend game, I want to find a nearby opponent at my skill level and availability, so I can play consistently without awkward coordination.",
    "journey": [
      [
        "Need",
        "Decide to play this weekend",
        "Recognise existing alternatives",
        "Intent"
      ],
      [
        "Search",
        "Enter location, skill, availability",
        "Filter compatible pool",
        "Liquidity"
      ],
      [
        "Compare",
        "Review candidate and trust signals",
        "Show relevant options",
        "Selection"
      ],
      [
        "Confirm",
        "Agree time and venue",
        "Reserve/confirm both parties",
        "Match"
      ],
      [
        "Return",
        "Play and rate outcome",
        "Track completion and repeat",
        "Retention"
      ]
    ],
    "worked": "Illustrative Sydney pilot: recruit 100 intermediate players around one club, observe how many searches produce a suitable match within 48 hours, then compare with a smaller dispersed group. Assume 30% available and 20% skill-compatible: roughly six candidates in the concentrated pool before other filters. Manually coordinate first matches and interview non-converters. Test positioning against clubs and messaging groups. Do not assume the model proves demand; measure completed matches, cancellations and time to match.",
    "strength": "Segmentation and JTBD clarify who and why; local liquidity models expose marketplace constraints; focused pilots concentrate learning.",
    "weak": "Segments may be unstable or oversimplified. Availability and skill are correlated. A successful manual pilot may not scale and network effects are not guaranteed defensibility.",
    "when": "Use for new products, market entry, ecosystem and positioning decisions. Revisit assumptions as actual behaviour emerges.",
    "summary": [
      "Strategy chooses audience, differentiated value and trade-offs.",
      "JTBD describes progress in a specific circumstance.",
      "Marketplace value depends on relevant density, not total registrations.",
      "Measure successful outcomes and validate with focused pilots."
    ],
    "check": [
      "Why might national user growth fail to improve a local matching app?",
      "Users may not overlap in geography, sport, skill or time; relevant local liquidity matters more than aggregate growth."
    ]
  },
  {
    "start": [
      "Every roadmap is a resource decision",
      "A roadmap communicates a sequence of investments intended to achieve outcomes. It is not simply a list of features sorted by stakeholder volume. Engineering and design time are scarce, and choosing one initiative delays another. Opportunity cost is the value of the best alternative forgone. Start with the strategic objective and constraints before scoring options.",
      "Prioritisation frameworks make trade-offs discussable. RICE stands for reach, impact, confidence and effort. Reach counts people or events in a stated period; impact estimates effect per person on the chosen outcome; confidence discounts weak evidence; effort is comparable person-time. Scores only make sense when inputs are measured on consistent scales."
    ],
    "deeper": [
      "Calculate and challenge a score",
      "Option A reaches 600 users per quarter, impact 2, confidence .8, effort 3 person-months. Score = 320. Option B reaches 1,000, impact .5, confidence .5, effort 2: score 125. Option A ranks higher under these assumptions. But if reach refers to monthly users for A and quarterly users for B, the comparison is invalid. If effort is not comparable, revise it.",
      "Some work cannot be fairly scored by direct conversion alone: security fixes, contractual obligations, instrumentation, platform foundations and accessibility. Treat non-negotiable work separately, and include dependencies and learning value. A high-impact but uncertain bet may deserve a research sprint rather than a full build. Define stop conditions and revisit scores when new evidence arrives."
    ],
    "job": "For quarterly planning, define the outcome (e.g. activation of eligible new teams), then compare proposals using consistent reach periods, impact estimates and effort ranges. Separate mandatory reliability/security work. Ask what evidence supports each score; write a recommendation with trade-offs, dependencies, risks and deferred options. Communicate a roadmap as an evolving hypothesis, not a fixed commitment.",
    "persona": "A new user searching for a sports opponent with only a short window to play.",
    "jtbd": "When I have limited free time, I want to find an available opponent quickly, so I don't spend my entire window coordinating.",
    "journey": [
      [
        "Search",
        "Enter availability",
        "Identify candidate bottleneck",
        "Pain"
      ],
      [
        "Choose",
        "Filter options",
        "Compare filters, badges and chatbot",
        "Alternatives"
      ],
      [
        "Prioritise",
        "PM estimates reach, impact, confidence, effort",
        "Score and review constraints",
        "Decision"
      ],
      [
        "Build",
        "Deliver smallest useful filter",
        "Instrument search outcomes",
        "Test"
      ],
      [
        "Learn",
        "Observe confirmation and cancellation",
        "Review result and next bet",
        "Iterate"
      ]
    ],
    "worked": "Illustrative RICE: filters 800×2×0.8/3≈427; badges 500×1×0.7/2=175; chatbot 900×0.5×0.5/5=45. Choose filters provisionally. Validate that availability mismatch, not sparse local supply, is driving failure. If filters reduce search results without increasing confirmed matches, revisit the hypothesis. If an unrelated security issue blocks safe launch, handle it independently of RICE. Document why badges and chatbot are deferred and how evidence could change ranking.",
    "strength": "RICE makes assumptions transparent and enables structured comparison. Decision memos communicate opportunity cost and strategic reasoning.",
    "weak": "Subjective inputs can create false precision; scores may be gamed, hide dependencies or undervalue long-term work. Rankings change with assumptions and context.",
    "when": "Use for comparable discretionary bets after defining strategy. Do not let scores override mandatory obligations or engineering judgement.",
    "summary": [
      "Start with objective and constraints, then score alternatives.",
      "Use consistent RICE units and evidence-based confidence.",
      "Account for dependencies, risk and mandatory work.",
      "Document trade-offs and revisit decisions when evidence changes."
    ],
    "check": [
      "A critical privacy fix has lower RICE than a growth feature. Does that mean defer it?",
      "No. Mandatory risk and safety obligations can override discretionary scoring."
    ]
  },
  {
    "start": [
      "What good interaction design feels like",
      "Interaction design is the behaviour of a product when people attempt a task. An affordance is a possible action; a signifier communicates it, such as a labelled button. Feedback tells the user what happened. A mental model is their expectation of how a system behaves. When the interface contradicts that model, users hesitate, make mistakes or lose trust.",
      "A user journey includes their intent, touchpoints, questions, emotions and outcomes. A task flow focuses on steps and system states. Useful states include initial, empty, loading, success, error, offline and restricted access. Design for interruptions, failures and recovery as well as the happy path. A PM should be able to explain how a design improves a task, not just how it looks."
    ],
    "deeper": [
      "Accessibility and recovery are product requirements",
      "People may use keyboard navigation, screen readers, touch input, zoom or reduced motion. Important information should not rely only on colour. Controls need meaningful names, visible focus and usable targets. Dynamic status should be announced appropriately. Error messages should explain what went wrong and how to recover, with preserved user input where possible. Avoid making users re-enter information unnecessarily.",
      "Consider a booking action: idle → pending → confirmed or conflict/error. A spinner without a time expectation or recovery may leave users confused. Immediate success before authoritative confirmation can mislead. An actionable conflict message can suggest alternatives while preserving search filters. The backend must still enforce capacity; visual design cannot fix an inconsistent state model."
    ],
    "job": "During design review, trace the main JTBD through all system states and ask what happens if network, permissions or input change. Pair with designers and engineers to define accessible acceptance criteria. For a Jira-style work-item form, preserve drafts on errors, explain required fields and ensure keyboard/screen-reader users can discover and correct issues. Measure task completion, recovery and support burden alongside conversion.",
    "persona": "A user completing a form to join a sports match, only to find it has filled.",
    "jtbd": "When my chosen match becomes unavailable, I want a clear reason and an easy alternative, so I can still find a game without starting again.",
    "journey": [
      [
        "Discover",
        "Choose suitable match",
        "Show availability and constraints",
        "Ready"
      ],
      [
        "Act",
        "Tap Join",
        "Show pending feedback",
        "Processing"
      ],
      [
        "Conflict",
        "Match fills",
        "Server reports conflict",
        "Not confirmed"
      ],
      [
        "Recover",
        "Read reason and alternatives",
        "Preserve filters and suggest relevant options",
        "Next action"
      ],
      [
        "Succeed",
        "Join another match",
        "Confirm authoritative booking",
        "Completion"
      ]
    ],
    "worked": "Compare two mock interfaces: A displays 'Error 409'; B displays 'This match just filled up. View similar matches' with a button and preserved filters. Both use the same backend. In five qualitative sessions observe whether users understand the state and recover. Then use a properly designed experiment to compare recovery rate among failed joins and total completed matches, with cancellation and support contacts as guardrails. Check keyboard focus, screen reader announcement and non-colour status cues.",
    "strength": "Journey maps and state diagrams expose friction; prototypes make recovery tangible; accessibility reviews improve inclusion and usability.",
    "weak": "A prototype may not reproduce latency, permissions or real behaviour. Small usability samples cannot estimate population lift reliably. A beautiful interface cannot correct missing supply or unsafe backend logic.",
    "when": "Use throughout discovery, design and delivery, especially for high-stakes actions and failure states. Combine qualitative evidence and quantitative outcomes.",
    "summary": [
      "Signifiers, feedback and mental models guide interaction.",
      "Design all meaningful states, not just happy paths.",
      "Preserve user effort and provide actionable recovery.",
      "Measure real task success and validate accessibility."
    ],
    "check": [
      "Why is a red border alone insufficient to communicate a validation error?",
      "Colour perception varies and assistive technology may not convey it. Include a clear text explanation and appropriate accessible state."
    ]
  },
  {
    "start": [
      "Discovery starts before a solution",
      "Product discovery is systematic learning about user needs and risks. A hypothesis is a testable belief, not a fact. An assumption is something you believe but have not yet validated. A JTBD statement describes the progress a person seeks in a situation. A useful interview investigates recent behaviour rather than soliciting compliments for an idea.",
      "For example, instead of 'Would you use our amazing app?' ask 'Tell me about the last time you tried to find a tennis opponent. What did you do first? What was difficult? What happened next?' Observe behaviour, capture direct evidence with consent, and distinguish quotes or actions from your interpretation. Recruit participants with relevant variation; a group of friends may not represent the target audience."
    ],
    "deeper": [
      "Choose a method for the uncertainty",
      "Interviews explore motivations, constraints and past behaviour. Usability tests observe people attempting a task in an existing or prototype interface. Analytics reveal behaviour at scale if instrumentation is reliable. Experiments estimate causal effects under assumptions. Surveys can quantify self-reported attitudes in a defined sample, but wording and sampling affect validity. No single method answers all questions.",
      "Behavioural design applies insights about attention, defaults, mental models and friction to make useful actions easier. Use progressive disclosure and clear choices rather than manipulation. When a default is offered, make it understandable, aligned with the user's interests and easy to change. Avoid deceptive consent, artificial urgency and hiding cancellation. Test whether improvements help people accomplish their own goals."
    ],
    "job": "Maintain a discovery evidence table with assumption, question, method, observation, confidence and next decision. In an enterprise PM role, combine customer interviews, support themes, permitted telemetry and usability sessions. Identify who was excluded, distinguish user/admin/buyer needs, and bring evidence into prioritisation. Agree with design research on participant recruitment and with analytics on any experiment needed to quantify impact.",
    "persona": "An intermediate player who cannot confidently choose a skill level in a matching prototype.",
    "jtbd": "When searching for a game, I want to understand which skill category represents me, so I can find a fair match without embarrassment or wasted time.",
    "journey": [
      [
        "Recruit",
        "Find relevant players across experience",
        "Select realistic task and consent",
        "Sample"
      ],
      [
        "Observe",
        "Ask player to choose skill and find match",
        "Record behaviour without coaching",
        "Evidence"
      ],
      [
        "Analyse",
        "Identify hesitation and misinterpretation",
        "Separate observation from hypothesis",
        "Insight"
      ],
      [
        "Prototype",
        "Add concrete skill examples",
        "Retest comprehension",
        "Learning"
      ],
      [
        "Validate",
        "Compare revised flow at scale",
        "Measure completed matches and fairness",
        "Decision"
      ]
    ],
    "worked": "Five illustrative participants attempt a matching task. Three succeed; two repeatedly change skill filters and cannot explain the labels. Observation: repeated edits and verbal confusion. Hypothesis: concrete examples of skill levels improve comprehension. Prototype descriptions, retest with a fresh group, then measure search-to-confirmed-match conversion and cancellation at scale if appropriate. Alternative explanation: there are too few compatible players. Do not claim the observed 60% is the precise population success rate or that confusion necessarily caused every failure.",
    "strength": "Interviews reveal motivations; usability tests show friction; analytics quantify patterns; experiments test causal impact. Combining methods reduces blind spots.",
    "weak": "Recruitment bias, leading questions, observer effects and small samples limit conclusions. Self-reports may differ from behaviour. Experiments require enough traffic and valid design.",
    "when": "Use throughout the lifecycle; choose the least expensive credible method for the most consequential uncertainty. Validate conclusions with complementary evidence.",
    "summary": [
      "Ask about recent behaviour and actual constraints.",
      "Separate observation, inference and hypothesis.",
      "Choose research methods based on the question.",
      "Use ethical behavioural design and triangulate evidence before committing."
    ],
    "check": [
      "Three of five participants complete a task. Can you claim population success is exactly 60%?",
      "No. It is the observed sample rate; the small qualitative sample is useful for identifying friction, not precise population estimation."
    ]
  }
];
