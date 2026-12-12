/* PM Studio study chapters; fictional numbers are illustrative. */
const chapters = [
  [
    [
      "What happens when you press a button?",
      "A web application is a conversation between systems. The browser renders HTML, CSS and JavaScript, collects input, and sends a request across the network. The backend is code running on a server; it applies product rules, reads or writes persistent data, and returns a response. An API is the agreed interface for that conversation, not necessarily a separate server. The database stores records even after the browser closes. A cache stores reusable copies to speed up access, but the authoritative state lives elsewhere."
    ],
    [
      "Follow the request",
      "Imagine a Matchup player pressing Join on match 42. The browser sends POST /matches/42/join with a session credential. The server authenticates who is asking, authorises whether they may join, validates the match ID, checks capacity and writes a membership. A successful response might be HTTP 201 with a membership ID. The browser updates the screen. If the match has filled, the server may instead return 409 Conflict and the interface should refresh and show an alternative."
    ],
    [
      "The hard part: concurrency",
      "Two people can see one remaining place at the same time. Both browsers can honestly think the place is available. The server must enforce the invariant that confirmed memberships never exceed capacity. A transaction, conditional update or appropriate lock can protect this rule; a unique constraint can prevent duplicate memberships. The right approach depends on the database and workload. Disabling a button improves usability but does not enforce security or concurrency."
    ],
    [
      "PM decisions",
      "Define the product contract before discussing implementation: who may join, what counts as confirmed, what happens on timeout, and what users see when a match is full. Ask engineering where the source of truth is and which failure states are observable. A useful acceptance criterion is: when two eligible users compete for the last slot, exactly one receives confirmation and the other sees a recoverable conflict."
    ],
    [
      "Worked public example",
      "Jira Cloud's documented issue-creation REST endpoint accepts issue fields and returns identifiers after successful creation. Read its request and response schema to see how a user-facing form becomes a machine-readable contract. This is a conceptual analogy, not a description of Jira's private architecture."
    ],
    [
      "Remember",
      "Frontend = experience; backend = rules; API = contract; database = durable state. Security and authoritative invariants belong on the server."
    ]
  ],
  [
    [
      "Reliability is a product feature",
      "Latency measures how long an operation takes; throughput measures operations per second; availability describes how often a service can serve requests. An average can conceal a poor experience: p95 latency of 800 ms means roughly 95% of observed requests finish within 800 ms. A service-level indicator is a measurement; a service-level objective is its target over a defined period. Choose targets around user outcomes, not just server uptime."
    ],
    [
      "Caching, capacity and trade-offs",
      "A cache can answer repeated reads without hitting the original service. With 1,000 reads per second and a 70% hit rate, about 300 reach the backend in a simplified model. The trade-off is freshness: a venue description may tolerate a five-minute delay, but remaining booking capacity must be checked against authoritative state when committing a booking. TTL defines how long a cached entry may remain valid; invalidation updates or removes stale entries. Real systems also face cache misses, hot keys and traffic bursts."
    ],
    [
      "When things fail",
      "Timeouts do not prove an operation failed; the server may have committed it before the response was lost. Retrying blindly can cause duplicates or overload. Idempotency means repeated requests have the same intended effect; a stable key is one technique. Rate limits constrain request volume; HTTP 429 commonly signals rate limiting. Honour Retry-After where supplied, back off and add jitter. A queue can smooth bursts, but increases waiting and introduces eventual completion."
    ],
    [
      "PM worked case",
      "Matchup is slow on Sunday at 9 am. Suppose p95 increases from 400 ms to 2.5 seconds while booking errors climb. First segment by endpoint and traffic source. If browsing reads overload the backend, consider caching noncritical suggestions and limiting background refreshes. Do not cache final booking approval. Define a fallback: show last-known suggestions with a freshness indicator and preserve user input if booking fails. Compare p95 and successful booking rate before and after rollout."
    ],
    [
      "Real-world exemplar",
      "Jira Cloud documents rate limits and guidance for handling 429 responses. A PM designing an integration needs to budget request volume, define retry behaviour and communicate delays to users."
    ],
    [
      "Remember",
      "Ask: what breaks, who notices, how do we detect it, and how do we recover? Speed, consistency, cost and resilience are trade-offs, not independent sliders."
    ]
  ],
  [
    [
      "Start with the question, not SQL",
      "A metric needs an entity, event, denominator and time window. For activation, define eligible new users and a meaningful first value event. A funnel is a sequence of milestones; step conversion divides by the previous step, whereas overall conversion divides by the starting population. If 1,000 sign up, 600 create profiles and 240 book, profile conversion is 60%, booking among profile creators is 40%, and overall booking conversion is 24%."
    ],
    [
      "How relational data works",
      "A users table may contain user_id, device, signup_date and activated (0 or 1). A bookings table has booking_id and user_id. SELECT chooses output columns, FROM identifies the table, WHERE filters records, GROUP BY forms groups, and aggregate functions summarise them. A LEFT JOIN preserves users with no booking; an INNER JOIN removes unmatched users. Joining one user to several bookings multiplies rows, so count distinct users or aggregate bookings first."
    ],
    [
      "Walk through a query",
      "SELECT device, COUNT(*) AS users, AVG(activated) AS activation_rate FROM users GROUP BY device;\nIf mobile has one activated user out of four and desktop has three out of four, the query returns 25% and 75%. The average of non-null binary 0/1 values is the proportion of ones. Check missing values, duplicates and event definitions first. This eight-person dataset is instructional; it cannot establish a population difference."
    ],
    [
      "Cohorts and retention",
      "A cohort groups users by a shared starting event such as signup week. Day-7 retention might mean returning exactly on day seven, or during a defined seven-day interval; specify the definition. Compare only cohorts with equal opportunity to reach the measurement window. Segmenting by device, market or acquisition channel can reveal variation hidden by an aggregate, but confounding may explain the difference."
    ],
    [
      "PM worked case",
      "Activation falls from 40% to 35%. Check instrumentation changes, cohort maturity, sample size and acquisition mix. Locate the funnel step where the decline concentrates. Then inspect session evidence and interview users. If mobile friction is suspected, test a targeted change with random assignment rather than declaring causation from the dashboard."
    ],
    [
      "Remember",
      "A good analysis ends with a decision, uncertainty, and the next evidence to collect. SQL is a tool for answering well-defined product questions."
    ]
  ],
  [
    [
      "Why experiments exist",
      "Observational data tells us what happened, not necessarily why. Randomised experiments estimate causal effects by assigning eligible units to control and treatment. Randomisation balances confounders in expectation; it does not guarantee identical groups. Pick the unit carefully: user-level assignment may contaminate a team collaboration feature if colleagues interact across groups."
    ],
    [
      "Define the experiment before launch",
      "Write a hypothesis, eligible population, assignment unit, primary metric, guardrails, minimum detectable effect, sample size and duration. Power is the probability of detecting a specified real effect under assumptions. Too little traffic means a useful effect can be missed. Repeatedly peeking and stopping when significance appears can inflate false positives unless the method accounts for sequential testing."
    ],
    [
      "Work the numbers",
      "Suppose control has 400 activations from 2,000 users (20%) and treatment 460 from 2,000 (23%). Absolute lift = 3 percentage points. Relative lift = 3/20 = 15%. For large independent samples, the approximate standard error of the difference is sqrt[pC(1−pC)/nC + pT(1−pT)/nT], about 1.30 points. An approximate 95% interval is 3 ± 1.96×1.30 = 0.45 to 5.55 points. An interval quantifies sampling uncertainty under assumptions; it does not guarantee the next experiment repeats the result."
    ],
    [
      "Interpret before shipping",
      "Check assignment ratios, event quality, exposure, missing data and guardrails. A lift can be statistically significant but too small to justify cost. Conversely, an inconclusive result is not proof of no effect. If a treatment raises activation but support contacts increase beyond a pre-agreed threshold, investigate before full rollout. Consider effects by segment without treating exploratory comparisons as confirmed findings."
    ],
    [
      "Real-world exemplar",
      "Microsoft Research publishes work on online controlled experimentation. The lesson for a PM is to build trustworthy instrumentation and decision rules rather than simply compare two dashboard values."
    ],
    [
      "Remember",
      "Randomise, predefine, validate, estimate, decide. A good experiment documents what evidence would reverse the decision."
    ]
  ],
  [
    [
      "Recurring revenue is a stock and a flow",
      "Monthly recurring revenue (MRR) normalises subscription revenue to a monthly amount. Annual recurring revenue (ARR) is often 12 × MRR for a simple stable subscription model; it is not the same as recognised annual revenue or cash collected. An MRR bridge starts with existing revenue, adds new and expansion MRR, subtracts contraction and churn, and ends with the new balance."
    ],
    [
      "Worked SaaS revenue bridge",
      "Start with $100,000 MRR. New customers add $12,000, existing customers expand by $8,000, contraction loses $3,000 and churn loses $5,000. Ending MRR = $112,000. Net revenue retention (NRR) excludes new accounts: (100+8−3−5)/100 = 100%. Gross revenue retention (GRR) excludes expansion too: (100−3−5)/100 = 92%. Logo churn counts lost customer accounts rather than revenue. These distinctions explain whether growth comes from acquisition or the installed base."
    ],
    [
      "Unit economics",
      "Gross profit = revenue minus direct cost of delivering service; gross margin divides that by revenue. CAC is acquisition cost divided by acquired customers for a consistent period and attribution basis. A rough gross-profit lifetime value for stable subscriptions is monthly revenue per account × gross margin ÷ monthly logo churn, assuming constant churn and margin. For $50 monthly revenue, 80% margin and 2% churn, that simplified LTV is $2,000; if CAC is $400, LTV/CAC is 5 and simple gross-profit payback is 10 months. Real models need cohort variation, expansion, discounting and cost assumptions."
    ],
    [
      "PM worked case",
      "A new AI feature increases expansion by $5 per seat but costs $3 per active seat to serve. Measure paid adoption, incremental gross profit, usage cost and retention rather than revenue alone. Model heavy-user scenarios; consider usage limits or pricing tiers. A product can grow revenue while weakening margin."
    ],
    [
      "Remember",
      "Revenue is not profit, ARR is not cash, and growth from new customers is not retention. Build a bridge that makes each driver visible."
    ]
  ],
  [
    [
      "Opportunity sizing without false precision",
      "TAM describes the broad addressable market, SAM the part you can serve given product and distribution constraints, and SOM the realistically obtainable portion. A bottom-up estimate often helps: count eligible customers, multiply by realistic adoption and value per customer, then state assumptions. Do not present an estimate as a forecast unless you have evidence supporting those inputs."
    ],
    [
      "Worked investment case",
      "A booking feature reaches 100,000 eligible users. Assume 10% adopt and each adopter contributes $20 per year after variable costs. Annual contribution is $200,000. If build costs $120,000 and fixed operating cost is $20,000/year, steady-state net annual contribution is $180,000 and simple payback is eight months at that run rate. This ignores ramp-up, discounting and risk; a monthly cash-flow model is better for a formal investment decision."
    ],
    [
      "Sensitivity and opportunity cost",
      "At 5% adoption, annual contribution is $100,000 before fixed cost; at 20% it is $400,000. The low case gives $80,000 net and 18-month steady-state payback. Compare the initiative against alternative uses of the same people, not just against doing nothing. Sunk costs are already incurred and should not determine future investment. Recurring cloud, support and compliance costs affect long-run economics."
    ],
    [
      "Build a decision memo",
      "State the customer problem, eligible segment, assumptions, low/base/high cases, cost and capacity, risks and evidence that would invalidate the bet. Define a staged investment: prototype first, validate adoption, then fund full rollout if threshold is met. Example gate: proceed only if at least 10% of target testers adopt and evidence suggests acceptable contribution margin. Choose thresholds that match the business context."
    ],
    [
      "Remember",
      "The purpose of a model is to expose assumptions and improve a decision, not manufacture precision. Always distinguish incremental contribution from total revenue."
    ]
  ],
  [
    [
      "What an LLM does",
      "A large language model generates tokens based on the supplied context and learned patterns. Tokens are pieces of text; a context window limits how much information can be processed in a request. The model can produce plausible but incorrect text, so fluent answers are not evidence of truth. Inference means running a trained model to produce a result; training changes model parameters. Fine-tuning adapts parameters using training examples, but it is not usually the simplest way to supply constantly changing facts."
    ],
    [
      "Retrieval-augmented generation",
      "RAG retrieves relevant information before asking a model to answer. A typical pipeline ingests documents, splits them into chunks, builds a searchable index, retrieves relevant chunks for a query and supplies them with instructions to the model. Embeddings are numeric representations used for similarity search; keyword search can complement them. Retrieval quality, permissions, context limits and answer grounding all matter."
    ],
    [
      "Worked example",
      "A sports app assistant receives “Can I cancel a match?” Search retrieves a cancellation article and filters by the user's permissions. The model uses the eligible text to explain the policy, cites the source and admits uncertainty if evidence is missing. If retrieval instead returns an unrelated article, a more eloquent answer does not fix the missing evidence. Measure retrieval recall on known questions and separately evaluate answer correctness."
    ],
    [
      "Agents and tool calling",
      "A model can propose a structured tool call such as get_match_status. Application code validates the arguments and authorisation, calls the real service and returns results. For write operations, enforce business rules and require appropriate confirmation. MCP is a protocol for connecting applications to tools and context; it is not a model or permission system by itself."
    ],
    [
      "PM decision",
      "Use deterministic logic for exact capacity or billing rules. Use an LLM when natural language, ambiguity or synthesis adds value. For a policy assistant, define source freshness, citation requirements, refusal behaviour, latency and per-answer cost. Never let model output alone grant permissions or commit bookings."
    ],
    [
      "Remember",
      "Retrieval supplies evidence; generation creates language; tools interact with systems. Each can fail separately."
    ]
  ],
  [
    [
      "Quality must be designed, not assumed",
      "An AI evaluation set contains representative inputs and a rubric or expected behaviour. Include common tasks, long-tail cases, ambiguous inputs, permission boundaries and adversarial content. Separate development cases from held-out cases to reduce overfitting. Human reviewers can assess nuanced quality; automated checks can measure structured outputs or citation matches. Neither method is perfect: monitor agreement and inspect failures."
    ],
    [
      "Worked evaluation",
      "A support assistant has 100 held-out cases. Ninety pass the rubric, giving an observed pass rate of 90%. Suppose two cases disclose private data and p95 latency is 2.4 seconds. A release rule requires at least 90% pass, zero observed privacy failures and p95 at most two seconds. The candidate fails despite hitting the aggregate quality target. Zero observed failures in a finite test does not guarantee zero production failures; severe failures require additional controls."
    ],
    [
      "Cost and latency",
      "Inference cost often depends on input and output token usage and model pricing. With a hypothetical average cost of $0.02 per request, 50,000 requests cost $1,000 before infrastructure or retrieval expense. Long contexts, extra tool calls and retries may increase cost and latency. Compare smaller models, caching eligible responses, retrieval limits and routing by task complexity; evaluate the quality impact rather than assuming cheaper is better."
    ],
    [
      "Rollout and safety",
      "Treat retrieved content and model-generated tool arguments as untrusted. Enforce authorisation outside the model. Use limited rollout, monitoring, a feedback route, rate limits and rollback. Track errors by severity, not just average accuracy. Review real failures with privacy-safe sampling and rerun tests when models, prompts or retrieval change."
    ],
    [
      "PM decision",
      "Specify a quality rubric: correctness, groundedness, completeness and safe handling of uncertainty. Pair it with reliability and economics targets. Define who can block release and when users should be offered a deterministic or human fallback."
    ],
    [
      "Remember",
      "An evaluation is evidence about a defined sample and rubric, not a guarantee. Critical safety failures can override aggregate success."
    ]
  ],
  [
    [
      "HTTP and JSON",
      "HTTP is a protocol for communicating requests and responses. A request includes a method, URL, headers and optionally a body. GET usually reads; POST commonly creates or triggers an operation; PATCH partially updates; DELETE requests removal. An API contract specifies required fields, response formats and errors. JSON is a text data format with double-quoted keys, strings, numbers, booleans, arrays, objects and null; trailing commas are invalid."
    ],
    [
      "Walk through an API request",
      "POST /matches with Content-Type: application/json and body {\"sport\":\"tennis\",\"capacity\":2}. The server validates the caller and fields, creates a record and may return HTTP 201 with {\"id\":42,\"sport\":\"tennis\",\"capacity\":2}. GET /matches/42 can then retrieve the resource. Credentials belong in a secure session or authorised header, not in public code or URL parameters."
    ],
    [
      "Status codes and debugging",
      "200 indicates success; 201 creation; 400 invalid request; 401 missing or invalid authentication; 403 refused authorisation; 404 missing resource; 409 state conflict; 429 rate limit; 5xx indicates a server-side problem. Actual API contracts may vary. Open browser developer tools, choose Network, reproduce the issue, inspect method, URL, status, payload, response and timing. Redact credentials and personal data before sharing logs."
    ],
    [
      "PM worked case",
      "A create-match request returns 400 with “capacity must be at least 2”. Compare the sent payload with the documented contract. If the frontend allowed 1, add validation and a helpful inline message; the server must still reject invalid input. If the request returns 500, capture a request identifier, scope of impact and reproduction steps for engineering."
    ],
    [
      "Practice beyond the lab",
      "Use an authorised public test API or local mock to send a GET request and inspect the JSON. Change a mock POST field and predict the response before sending. Learn how to describe a bug as expected versus actual behaviour, reproducibility and impact."
    ],
    [
      "Remember",
      "Read the contract, inspect the actual request, isolate the failing layer, and verify the fix."
    ]
  ],
  [
    [
      "Design data around product rules",
      "A relational schema describes tables, columns and relationships. A primary key uniquely identifies a row. A foreign key references a valid row in another table. A unique constraint prevents duplicate values or combinations. For Matchup, players and matches are separate entities; memberships connect them in a many-to-many relationship. A membership can contain player_id, match_id, status and joined_at."
    ],
    [
      "Worked schema",
      "players(id, name); matches(id, capacity, starts_at); memberships(player_id, match_id, status). Add foreign keys from membership to player and match and a unique constraint on (player_id, match_id). Capacity is a cross-row rule, so uniqueness alone does not prevent overbooking. Use a transaction or another concurrency-safe invariant. Define whether cancelled memberships can be reactivated, and how deletion or privacy requests affect records."
    ],
    [
      "Git and deployment",
      "Git records version history as commits. A branch allows changes to be developed separately; a pull request supports review before merging. Continuous integration can run automated checks. Deployment puts code into an environment; release makes functionality available to users, sometimes via a feature flag. A merged commit is not necessarily deployed or released."
    ],
    [
      "Migrations and safe releases",
      "Changing a schema can break old application versions. An expand-and-contract approach might add a new nullable field, deploy compatible code, backfill data, switch reads and writes, then remove the old field later. Validate migration performance and rollback or forward-fix plans. Roll out gradually if appropriate and monitor error rates, data integrity and product metrics."
    ],
    [
      "PM worked case",
      "You want doubles matches as well as singles. Avoid hardcoding two members everywhere. Define capacity and team assignment rules, migration of existing matches, eligibility, old client behaviour and cancellation. Ask engineers which constraints can be enforced by the database and which require business logic."
    ],
    [
      "Remember",
      "Data modelling is product policy expressed as durable structure. Review invariants, edge cases, compatibility and release criteria."
    ]
  ],
  [
    [
      "Strategy starts with a choice",
      "Segmentation groups people with similar needs or behaviours. Targeting chooses which segment to serve first. Positioning explains why the chosen segment should prefer your product to alternatives. A useful statement identifies the audience, problem, differentiated value and credible reason to believe. Strategy is a coherent set of choices and trade-offs, not a list of features."
    ],
    [
      "Marketplace network effects",
      "A matching product becomes more useful when relevant participants join, but total user count is not enough. Players must be in the same area, available at similar times and compatible in skill and preferences. Liquidity means the likelihood of finding a suitable counterpart in a useful time. Network effects can be local and fragmented by sport or geography."
    ],
    [
      "Worked Matchup case",
      "Imagine 1,000 registered players, 20% available at a chosen time and 10% compatible. Under a simplified independence assumption there are 20 candidates. Spread those players evenly across ten suburbs and the expected local count may fall to two. Real availability and compatibility are correlated, so use actual search logs to validate the model. Seed one tennis community rather than launch every sport nationally."
    ],
    [
      "Competitive thinking",
      "Compare alternatives such as existing clubs, messaging groups and booking platforms, not just similar apps. Identify the job: find an equally skilled opponent at a convenient time without awkward coordination. A defensible wedge could be reliable local matching with verified attendance and skill calibration. A competitor may copy features; community density, trust and distribution relationships can be harder to replicate."
    ],
    [
      "Metrics and execution",
      "Track search-to-confirmed-match conversion, time to match, cancellation rate and repeat completed matches. Downloads are an acquisition metric, not evidence of marketplace value. Test one community with manual concierge matching before automating."
    ],
    [
      "Remember",
      "Where to play, how to win, and what not to do should reinforce one another."
    ]
  ],
  [
    [
      "Prioritisation is not strategy",
      "A score helps compare initiatives after you define an outcome and constraints. RICE estimates reach × impact × confidence ÷ effort. Reach is users or events in a fixed period, impact is a consistent relative scale, confidence is a fraction representing evidence strength, and effort is comparable person-time. Scores are relative, not forecasts of profit. Define the scales before scoring."
    ],
    [
      "Worked comparison",
      "Availability filters reach 800 users, impact 2, confidence 80%, effort 3 person-months: 800×2×0.8/3 ≈ 427. Profile badges reach 500, impact 1, confidence 70%, effort 2: 175. AI chatbot reaches 900, impact 0.5, confidence 50%, effort 5: 45. Under these illustrative assumptions, availability filters lead. But if the chatbot addresses a mandatory safety need, a scoring framework alone cannot decide. Low confidence may justify research instead of implementation."
    ],
    [
      "Opportunity cost and dependencies",
      "The same engineering team cannot simultaneously fund every bet. Compare value, evidence and capacity. Some work enables later initiatives: instrumentation may not lift activation directly but is needed to measure changes. Compliance and security obligations may be non-negotiable. Technical debt reduction can improve long-run delivery and reliability; include those outcomes rather than forcing every item into a growth metric."
    ],
    [
      "PM decision memo",
      "State the strategic objective, alternatives, evidence, assumptions, dependencies, risks and recommendation. Explain why now, why this team and what will be deferred. For filters, first validate that users struggle with availability rather than lack of supply. Define a success threshold such as improved search-to-booking conversion without increased cancellation. Decide how you will stop or iterate if results miss."
    ],
    [
      "Remember",
      "Use scoring to make assumptions visible. A roadmap communicates a sequence of bets and outcomes, not a promise that every item will ship."
    ]
  ],
  [
    [
      "Interaction design is communication",
      "An interface should show what actions are possible, what state the system is in and what happened after an action. Affordance describes possible action; signifiers communicate it. Feedback confirms or explains a change. A good user flow includes loading, empty, success, error and permission states, not just a happy path. Prevent errors where feasible and preserve user input when recovery is needed."
    ],
    [
      "Worked example: failed booking",
      "A player submits a join request but the match fills. A generic “Error” forces the user to guess. A useful message explains “This match just filled up” and offers a next action such as view similar matches or join a waitlist if supported. Keep their filters and profile details intact. Do not display success until confirmation is authoritative. While pending, show progress and prevent accidental duplicate taps without relying on the UI for server safety."
    ],
    [
      "Accessibility and cognitive load",
      "Make controls keyboard-operable, provide visible focus, meaningful labels and sufficient contrast. Do not rely on colour alone for status. Announce important dynamic changes to assistive technology; move focus thoughtfully when a new page loads. Plain language, progressive disclosure and consistent patterns reduce unnecessary cognitive load. Avoid deceptive defaults or artificial urgency."
    ],
    [
      "PM worked decision",
      "Compare two designs with the same backend: generic error versus explanatory recovery. Define task success, recovery rate, time to recovery, support contacts and accessibility observations. A usability test can reveal why people struggle; a sufficiently powered experiment can estimate impact on conversion. Do not hide errors to make completion metrics look better."
    ],
    [
      "Remember",
      "Product taste is the ability to identify meaningful friction, reason about the underlying interaction and connect an improvement to evidence. A beautiful screen that leaves users confused is not a good experience."
    ]
  ],
  [
    [
      "Discovery reduces uncertainty",
      "Discovery seeks evidence about customer problems and possible solutions before committing expensive resources. Start with a target segment and assumptions. Interview users about recent behaviour rather than asking whether they would hypothetically use your idea. Observe real tasks where possible. Separate what people did, what they said and what you infer. Ask neutral questions and recruit participants with relevant variation."
    ],
    [
      "Worked usability study",
      "Five users attempt to find a compatible match in a prototype. Three complete the task, two struggle with skill filters. Record the observed behaviour, context and severity; avoid claiming the population success rate is exactly 60%. Small qualitative studies are useful for finding friction, not measuring a precise population conversion rate. Iteratively revise the filters and test again. If measuring causal uplift, run an appropriate randomised experiment at larger scale."
    ],
    [
      "Behavioural design",
      "People have limited attention, rely on mental models and respond to friction. Good defaults can reduce effort when they reflect a user's needs and remain easy to change. Progressive disclosure presents relevant complexity when needed. Avoid manipulative designs, deceptive consent or hiding cancellation. Design with autonomy and trust as well as conversion."
    ],
    [
      "From insight to hypothesis",
      "Observation: users repeatedly adjust filters because skill labels are unclear. Hypothesis: showing examples of each skill level improves selection confidence and reduces failed searches. Prototype a clarification, test comprehension, then measure search-to-confirmed-match conversion and cancellation. Consider alternative explanations such as insufficient local supply."
    ],
    [
      "PM application",
      "Maintain an evidence table with assumption, source, observation, confidence and next step. Triangulate interviews, behaviour analytics, support themes and market evidence. Prioritise the highest-risk assumption rather than the most polished prototype."
    ],
    [
      "Remember",
      "Discovery is not a one-off research phase. Keep learning after release and change your roadmap when evidence changes."
    ]
  ]
];
