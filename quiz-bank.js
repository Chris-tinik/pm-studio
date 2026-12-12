/* Seven new questions per lesson plus the original question. */
const quizBank = [
  [
    [
      "Where must the true checkout price be verified?",
      [
        "Browser form",
        "Backend using trusted pricing data",
        "Analytics dashboard",
        "CSS"
      ],
      1,
      "Client input is untrusted."
    ],
    [
      "Two players join the final slot simultaneously. What prevents overbooking?",
      [
        "Atomic capacity check and write",
        "Disable one browser button",
        "Refresh once a minute",
        "Send two emails"
      ],
      0,
      "The authoritative write must enforce capacity."
    ],
    [
      "What defines the interface between client and service?",
      [
        "Database backup",
        "Design system",
        "Server hardware",
        "API contract"
      ],
      3,
      "A contract specifies requests and responses."
    ],
    [
      "A join request returns 409. What does it suggest?",
      [
        "Successful creation",
        "Missing credentials",
        "Conflict with current resource state",
        "Rate limiting"
      ],
      2,
      "Refresh availability and explain the conflict."
    ],
    [
      "Which layer renders the Join button?",
      [
        "Database",
        "Frontend",
        "Rate limiter",
        "Backup service"
      ],
      1,
      "The frontend presents the interface."
    ],
    [
      "Where should memberships persist?",
      [
        "Database",
        "CSS",
        "Browser animation",
        "API documentation"
      ],
      0,
      "A database maintains durable state."
    ],
    [
      "A response is lost after a successful join. What prevents duplicates?",
      [
        "Always insert another row",
        "Remove validation",
        "Clear browser history",
        "Idempotency or unique membership constraint"
      ],
      3,
      "Deduplication protects retries."
    ]
  ],
  [
    [
      "1,000 reads/s arrive and 70% hit cache. Backend reads/s?",
      [
        "700",
        "1,000",
        "300",
        "1,700"
      ],
      2,
      "1,000 × (1−0.7) = 300."
    ],
    [
      "p95 latency is 800 ms. Meaning?",
      [
        "Every request takes 800 ms",
        "About 95% finish within 800 ms",
        "Mean is 800 ms",
        "95% fail"
      ],
      1,
      "A percentile describes a distribution."
    ],
    [
      "Which is safest to cache briefly?",
      [
        "Public venue descriptions",
        "Final booking capacity without rechecking",
        "Payment approval",
        "Private data shared across users"
      ],
      0,
      "Public descriptions tolerate staleness."
    ],
    [
      "1,000 reads/s, hit rate rises from 50% to 80%. Fewer backend reads/s?",
      [
        "80",
        "500",
        "800",
        "300"
      ],
      3,
      "Backend reads fall from 500 to 200."
    ],
    [
      "A payment times out. What should an idempotent retry reuse?",
      [
        "New key each time",
        "No identifier",
        "Same idempotency key",
        "Changed price"
      ],
      2,
      "A stable key identifies the original operation."
    ],
    [
      "Which metrics reveal poor tail experience?",
      [
        "Signups only",
        "p95 latency and error rate",
        "Screen width",
        "Cache size only"
      ],
      1,
      "Tail latency and errors expose reliability issues."
    ],
    [
      "A service is overloaded. What reduces pressure?",
      [
        "Limit nonessential requests and back off",
        "Retry everything immediately",
        "Disable monitoring",
        "Increase animations"
      ],
      0,
      "Backoff reduces additional work."
    ]
  ],
  [
    [
      "240 of 600 profile creators book. Step conversion?",
      [
        "24%",
        "60%",
        "84%",
        "40%"
      ],
      3,
      "240 ÷ 600 = 40%."
    ],
    [
      "Which SQL clause groups records for aggregation by device?",
      [
        "ORDER BY device",
        "WHERE device",
        "GROUP BY device",
        "SELECT DISTINCT device"
      ],
      2,
      "GROUP BY forms groups for aggregate functions."
    ],
    [
      "A LEFT JOIN from users to bookings retains which users?",
      [
        "Only users with bookings",
        "All users including unmatched ones",
        "Only users without bookings",
        "Only duplicate users"
      ],
      1,
      "Unmatched left-side rows remain."
    ],
    [
      "AVG(activated) for non-null binary 0/1 values measures?",
      [
        "Activation proportion",
        "Total activations",
        "Median duration",
        "Device count"
      ],
      0,
      "The mean is the fraction of ones."
    ],
    [
      "Which avoids immature seven-day retention cohorts?",
      [
        "Compare yesterday with last month",
        "Ignore dates",
        "Include users without seven days",
        "Include only cohorts with full seven-day observation"
      ],
      3,
      "Equal observation windows avoid censoring bias."
    ],
    [
      "Mobile activation is 30%, desktop 60%. First step?",
      [
        "Assume design caused it",
        "Remove desktop traffic",
        "Check sample size, segments and event quality",
        "Immediately redesign"
      ],
      2,
      "Observed difference is not causal evidence."
    ],
    [
      "One user joins to many bookings before COUNT(*) risks?",
      [
        "Randomisation",
        "Double counting users",
        "Guaranteed deduplication",
        "Lower latency"
      ],
      1,
      "One-to-many joins multiply rows."
    ]
  ],
  [
    [
      "Control 10%, treatment 12%. Absolute lift?",
      [
        "2 percentage points",
        "20 percentage points",
        "12 percentage points",
        "0.2 percentage points"
      ],
      0,
      "12−10 = 2 points."
    ],
    [
      "Why randomly assign users?",
      [
        "Guarantee equal outcomes",
        "Eliminate noise",
        "Avoid measuring outcomes",
        "Reduce systematic group differences"
      ],
      3,
      "Randomisation balances confounders in expectation."
    ],
    [
      "A 95% lift interval is −1 to +4 points. What follows?",
      [
        "Treatment definitely wins",
        "Treatment definitely loses",
        "Zero remains compatible with data",
        "Lift is exactly four points"
      ],
      2,
      "The interval includes zero."
    ],
    [
      "Useful onboarding guardrail?",
      [
        "Number of design files",
        "Support tickets per eligible user",
        "Number of meetings",
        "Logo colour"
      ],
      1,
      "Guardrails capture potential harm."
    ],
    [
      "Why predefine duration and sample size?",
      [
        "Reduce false positives from unplanned repeated testing",
        "Guarantee significance",
        "Ensure everyone converts",
        "Avoid hypotheses"
      ],
      0,
      "Repeated unadjusted tests inflate false-positive risk."
    ],
    [
      "Clicks rise but completed bookings fall. What guides launch?",
      [
        "Clicks alone",
        "Largest metric",
        "Design preference",
        "Primary outcome and guardrails"
      ],
      3,
      "Decide against predefined outcomes and harm thresholds."
    ],
    [
      "What is statistical power?",
      [
        "Probability null is true",
        "Size of revenue lift",
        "Probability of detecting a specified true effect under assumptions",
        "Number of metrics"
      ],
      2,
      "Power describes sensitivity to an alternative."
    ]
  ],
  [
    [
      "MRR $25,000. Annualised recurring revenue?",
      [
        "$25,000",
        "$300,000",
        "$2,083",
        "$250,000"
      ],
      1,
      "12 × $25,000."
    ],
    [
      "Start $10k MRR, expansion $2k, churn $1k, new $3k. Ending MRR?",
      [
        "$14k",
        "$11k",
        "$15k",
        "$12k"
      ],
      0,
      "10+2−1+3 = 14."
    ],
    [
      "Start cohort MRR $10k, expansion $2k, churn $1k. NRR?",
      [
        "140%",
        "90%",
        "120%",
        "110%"
      ],
      3,
      "(10+2−1)/10; exclude new accounts."
    ],
    [
      "Revenue $100k, cost of revenue $30k. Gross margin?",
      [
        "30%",
        "130%",
        "70%",
        "100%"
      ],
      2,
      "(100−30)/100."
    ],
    [
      "$5,000 to acquire 100 customers. CAC?",
      [
        "$500",
        "$50",
        "$5",
        "$100"
      ],
      1,
      "Acquisition spend divided by acquired customers."
    ],
    [
      "What does logo churn measure?",
      [
        "Lost accounts relative to starting accounts",
        "Lost revenue only",
        "New leads",
        "Expansion revenue"
      ],
      0,
      "Logo churn counts accounts."
    ],
    [
      "Why compare gross-profit LTV with CAC?",
      [
        "Calculate latency",
        "Measure visual quality",
        "Avoid retention analysis",
        "Assess acquisition economics"
      ],
      3,
      "Lifetime contribution must justify acquisition cost."
    ]
  ],
  [
    [
      "100,000 users × 10% adoption × $20 annual contribution. Total?",
      [
        "$2,000,000",
        "$20,000",
        "$200,000",
        "$100,000"
      ],
      2,
      "100,000 × .1 × 20."
    ],
    [
      "$120k upfront; $10k monthly net contribution. Simple payback?",
      [
        "1 month",
        "12 months",
        "120 months",
        "6 months"
      ],
      1,
      "120,000 ÷ 10,000."
    ],
    [
      "What does SOM represent?",
      [
        "Realistically obtainable market",
        "All possible buyers",
        "Historical sales",
        "Engineering spend"
      ],
      0,
      "SOM narrows to realistically capturable opportunity."
    ],
    [
      "Which is sensitivity analysis?",
      [
        "Use optimistic forecast only",
        "Hide uncertainty",
        "Change spreadsheet font",
        "Vary adoption and contribution across scenarios"
      ],
      3,
      "Sensitivity exposes which assumptions drive value."
    ],
    [
      "Choosing one project sacrifices another. Concept?",
      [
        "Sunk cost only",
        "Logo churn",
        "Opportunity cost",
        "Cache hit rate"
      ],
      2,
      "The next best alternative is forgone."
    ],
    [
      "What makes a business case falsifiable?",
      [
        "Vague value claim",
        "Measurable threshold and decision date",
        "Long feature list",
        "Fixed decision regardless of evidence"
      ],
      1,
      "A threshold allows evidence to change a decision."
    ],
    [
      "Why distinguish build and recurring costs?",
      [
        "Different impacts on payback and ongoing economics",
        "Always equal",
        "Only build cost matters",
        "Operating cost never matters"
      ],
      0,
      "Recurring costs reduce future contribution."
    ]
  ],
  [
    [
      "What does RAG add before generation?",
      [
        "Guaranteed correct output",
        "New model training every query",
        "A deterministic write",
        "Relevant retrieved source material"
      ],
      3,
      "Retrieval supplies context, not guaranteed accuracy."
    ],
    [
      "What is an embedding?",
      [
        "Password hash",
        "Database backup",
        "Numeric representation useful for similarity search",
        "HTTP status"
      ],
      2,
      "Embeddings represent features in vector space."
    ],
    [
      "Why filter documents by permissions?",
      [
        "Make tokens zero",
        "Prevent unauthorised information reaching the model",
        "Guarantee grammar",
        "Replace authentication"
      ],
      1,
      "The model must not receive inaccessible content."
    ],
    [
      "Which suits deterministic logic?",
      [
        "Check exact remaining match capacity",
        "Summarise messy feedback",
        "Draft a friendly message",
        "Explain ambiguous text"
      ],
      0,
      "Exact capacity rules need predictable enforcement."
    ],
    [
      "A fluent answer lacks evidence. What is the risk?",
      [
        "Guaranteed retrieval success",
        "Cache invalidation only",
        "Successful permission checking",
        "Unsupported generation or hallucination"
      ],
      3,
      "Fluent text may be false."
    ],
    [
      "What is a context window?",
      [
        "User count",
        "Monitor size",
        "Token capacity for processing a request",
        "Database table count"
      ],
      2,
      "It limits amount of text processed."
    ],
    [
      "Retrieval misses relevant article. Evaluate what?",
      [
        "Writing tone only",
        "Retrieval recall and relevance",
        "Temperature only",
        "Logo design"
      ],
      1,
      "Missing evidence is a retrieval issue."
    ]
  ],
  [
    [
      "90 of 100 evaluation cases pass. Pass rate?",
      [
        "90%",
        "10%",
        "100%",
        "0.9%"
      ],
      0,
      "90 divided by 100."
    ],
    [
      "Why use held-out examples?",
      [
        "Guarantee zero errors",
        "Avoid quality measurement",
        "Train on test answers",
        "Test generalisation beyond development examples"
      ],
      3,
      "Held-out data reduces evaluation overfitting."
    ],
    [
      "Accuracy passes but private data leaks; zero-leak gate. Decision?",
      [
        "Launch based on accuracy",
        "Ignore leak",
        "Block release and investigate",
        "Raise temperature"
      ],
      2,
      "Critical safety criteria override aggregate performance."
    ],
    [
      "What should an evaluation set cover?",
      [
        "Only easy cases",
        "Representative tasks, edge cases and risks",
        "A single prompt",
        "Marketing copy"
      ],
      1,
      "Coverage matters for reliability."
    ],
    [
      "$0.02 per request × 50,000 requests?",
      [
        "$1,000",
        "$100",
        "$10,000",
        "$250"
      ],
      0,
      "50,000 × .02."
    ],
    [
      "Which metric identifies slow AI responses?",
      [
        "Number of prompts",
        "Design reviews",
        "Signups alone",
        "p95 end-to-end latency"
      ],
      3,
      "Tail latency captures slow experiences."
    ],
    [
      "How monitor quality after launch?",
      [
        "Assume offline results stay constant",
        "Stop collecting feedback",
        "Sample failures, track metrics, rerun evaluations",
        "Measure only usage"
      ],
      2,
      "Production distributions can shift."
    ]
  ],
  [
    [
      "Which method conventionally reads matches?",
      [
        "POST",
        "GET",
        "DELETE",
        "PATCH"
      ],
      1,
      "GET retrieves representations without intended state changes."
    ],
    [
      "Which is valid JSON?",
      [
        "{\"sport\":\"tennis\",\"capacity\":2}",
        "{sport:'tennis'}",
        "{\"sport\":\"tennis\",}",
        "{capacity=2}"
      ],
      0,
      "JSON requires quoted keys and no trailing commas."
    ],
    [
      "Missing authentication. Typical status?",
      [
        "200",
        "404",
        "500",
        "401"
      ],
      3,
      "401 indicates missing or invalid authentication."
    ],
    [
      "Signed in but lacks permission. Typical status?",
      [
        "201",
        "429",
        "403",
        "502"
      ],
      2,
      "403 means the server refuses authorisation."
    ],
    [
      "What does 201 mean?",
      [
        "Timeout",
        "Resource created",
        "Rate limited",
        "Invalid JSON"
      ],
      1,
      "201 signals successful creation."
    ],
    [
      "Where inspect HTTP requests in Chrome?",
      [
        "Developer Tools Network tab",
        "Bookmarks",
        "Print preview",
        "Font settings"
      ],
      0,
      "Network tools expose status, headers and timing."
    ],
    [
      "POST returns 400 for missing field. Next step?",
      [
        "Retry unchanged forever",
        "Delete database",
        "Treat as success",
        "Compare payload with API contract"
      ],
      3,
      "Correct invalid input."
    ]
  ],
  [
    [
      "Which key uniquely identifies a row?",
      [
        "Foreign key alone",
        "CSS selector",
        "Primary key",
        "HTTP header"
      ],
      2,
      "A primary key identifies table rows."
    ],
    [
      "Membership references match ID. What enforces valid reference?",
      [
        "Colour palette",
        "Foreign key constraint",
        "Cache expiry",
        "Commit message"
      ],
      1,
      "Foreign keys enforce referential integrity."
    ],
    [
      "What prevents duplicate membership of a player in one match?",
      [
        "Unique constraint on player and match IDs",
        "Two nonunique indexes",
        "Longer names",
        "Frontend tooltip"
      ],
      0,
      "A composite unique constraint enforces pair uniqueness."
    ],
    [
      "What is a Git commit?",
      [
        "Live deployment by definition",
        "Database query",
        "API key",
        "Recorded snapshot of changes"
      ],
      3,
      "Commits record repository history."
    ],
    [
      "Why use a feature branch?",
      [
        "Guarantee security",
        "Replace tests",
        "Isolate changes before integration",
        "Delete main"
      ],
      2,
      "Branches support independent work and review."
    ],
    [
      "Deleting a column still used by old clients creates what risk?",
      [
        "Higher design fidelity",
        "Backward compatibility failure",
        "Guaranteed savings",
        "More power"
      ],
      1,
      "Old code may fail when schema changes."
    ],
    [
      "Why staged rollout?",
      [
        "Limit exposure while monitoring failures",
        "Eliminate every bug",
        "Avoid rollback planning",
        "Replace testing"
      ],
      0,
      "Gradual exposure reveals issues before full release."
    ]
  ],
  [
    [
      "Best focused launch segment for Matchup?",
      [
        "All athletes worldwide",
        "All phone owners",
        "Everyone who exercises",
        "Intermediate tennis players in one dense suburb"
      ],
      3,
      "A narrow wedge improves local liquidity."
    ],
    [
      "What is a direct network effect?",
      [
        "More colours improve matches",
        "More ads reduce all waits",
        "More compatible players improve matching value",
        "More code always improves UX"
      ],
      2,
      "Value can grow with relevant participant density."
    ],
    [
      "1,000 players × 20% available × 10% compatible. Toy expected candidates?",
      [
        "200",
        "20",
        "100",
        "2"
      ],
      1,
      "1,000 × .2 × .1."
    ],
    [
      "What is marketplace liquidity?",
      [
        "Likelihood of finding suitable counterpart promptly",
        "Cash in bank only",
        "Screen count",
        "Website visits"
      ],
      0,
      "Liquidity reflects successful matching."
    ],
    [
      "Useful early matching metric?",
      [
        "Downloads only",
        "Logo count",
        "Code size",
        "Share of searchers securing a suitable match"
      ],
      3,
      "Match success measures delivered value."
    ],
    [
      "What distinguishes positioning?",
      [
        "Lists all users only",
        "Sets price only",
        "Explains why chosen audience should prefer you",
        "Means deployment"
      ],
      2,
      "Positioning defines differentiated value."
    ],
    [
      "Cold-start strategy?",
      [
        "Launch everywhere with no supply",
        "Seed one local community with compatible participants",
        "Remove all filters",
        "Measure national traffic only"
      ],
      1,
      "Concentration can solve initial liquidity."
    ]
  ],
  [
    [
      "Reach 1,000, impact 2, confidence 80%, effort 4. RICE?",
      [
        "400",
        "800",
        "200",
        "1,600"
      ],
      0,
      "1,000 × 2 × .8 ÷ 4."
    ],
    [
      "What does RICE confidence represent?",
      [
        "Team size",
        "Exact conversion rate",
        "Total revenue",
        "Strength of evidence behind estimates"
      ],
      3,
      "It discounts uncertain estimates."
    ],
    [
      "Why prioritise a low-RICE mandatory security fix?",
      [
        "RICE forbids security",
        "Security always has zero effort",
        "Risk obligations can override scores",
        "Scores measure compliance perfectly"
      ],
      2,
      "Scoring supports judgement, not mandatory constraints."
    ],
    [
      "Same reach, impact and confidence, double effort. Score?",
      [
        "Doubles",
        "Halves",
        "Unchanged",
        "Zero"
      ],
      1,
      "Effort is the denominator."
    ],
    [
      "What makes a strategy more than a feature list?",
      [
        "Coherent choices about audience, advantage and trade-offs",
        "More features",
        "Longer timelines",
        "More tickets"
      ],
      0,
      "Strategy explains where to play and how to win."
    ],
    [
      "Instrumentation has no direct conversion lift but enables tests. How assess it?",
      [
        "Automatically discard",
        "Assign arbitrary huge reach",
        "Ignore downstream work",
        "Include dependency and learning value"
      ],
      3,
      "Enabling work can unlock future decisions."
    ],
    [
      "What should a decision memo explicitly include?",
      [
        "Only the winning idea",
        "Only the score",
        "Alternatives, assumptions and what is deferred",
        "Only launch date"
      ],
      2,
      "Trade-offs and evidence make reasoning inspectable."
    ]
  ],
  [
    [
      "A booking fails because the match filled. Best error recovery?",
      [
        "Show generic error only",
        "Explain the conflict and offer similar matches",
        "Pretend success",
        "Delete user filters"
      ],
      1,
      "Specific feedback and recovery reduce confusion."
    ],
    [
      "Why show a pending state?",
      [
        "Communicate processing and avoid accidental duplicate taps",
        "Guarantee backend concurrency",
        "Hide errors",
        "Skip server validation"
      ],
      0,
      "Feedback communicates system state."
    ],
    [
      "Which makes errors accessible?",
      [
        "Red colour alone",
        "Animation only",
        "Unlabelled icon",
        "Text explanation plus visible indicator"
      ],
      3,
      "Do not rely on colour alone."
    ],
    [
      "Which is a useful error recovery metric?",
      [
        "Number of screens",
        "Logo views",
        "Share of failed users who successfully recover",
        "Design file size"
      ],
      2,
      "Recovery rate measures actual outcome."
    ],
    [
      "What is a signifier?",
      [
        "Database constraint",
        "Cue communicating possible action",
        "Server response time",
        "Pricing model"
      ],
      1,
      "Signifiers tell people how to act."
    ],
    [
      "When should UI show confirmed booking?",
      [
        "After authoritative confirmation",
        "Immediately on every tap",
        "Before request",
        "After a fixed delay regardless of response"
      ],
      0,
      "UI should reflect durable state."
    ],
    [
      "Which reduces cognitive load?",
      [
        "Display all options at once",
        "Use inconsistent labels",
        "Hide important consequences",
        "Present relevant complexity progressively"
      ],
      3,
      "Progressive disclosure reduces unnecessary complexity."
    ]
  ],
  [
    [
      "Three of five test users succeed. What can you conclude?",
      [
        "Population rate is exactly 60%",
        "New design causes 60% lift",
        "Observed 60% in this sample, not precise population rate",
        "All users will succeed"
      ],
      2,
      "Small qualitative samples reveal friction, not precise rates."
    ],
    [
      "Best discovery interview prompt?",
      [
        "Would you love our amazing app?",
        "Tell me about the last time you tried to find an opponent",
        "Would you pay exactly $20?",
        "Is our design better?"
      ],
      1,
      "Recent behaviour is stronger than leading hypotheticals."
    ],
    [
      "What distinguishes observation from inference?",
      [
        "Observation records behaviour; inference interprets it",
        "They are identical",
        "Inference is always causal",
        "Observation is always a forecast"
      ],
      0,
      "Separate evidence from interpretation."
    ],
    [
      "Users struggle with skill labels. Next test?",
      [
        "Build national marketplace immediately",
        "Remove analytics",
        "Assume supply is perfect",
        "Prototype examples of skill levels and observe comprehension"
      ],
      3,
      "A focused prototype tests the suspected friction."
    ],
    [
      "What is an ethical default?",
      [
        "Hidden consent",
        "Hard-to-cancel subscription",
        "Easy to change and aligned with user needs",
        "Artificial urgency"
      ],
      2,
      "Defaults should respect autonomy."
    ],
    [
      "Which estimates causal impact of new design at scale?",
      [
        "Five interviews alone",
        "Appropriately powered randomised experiment",
        "One designer opinion",
        "Before-after screenshot"
      ],
      1,
      "Randomisation supports causal inference."
    ],
    [
      "How prioritise discovery work?",
      [
        "Test highest-risk assumption first",
        "Polish every screen first",
        "Ignore conflicting evidence",
        "Interview only enthusiastic users"
      ],
      0,
      "Reduce consequential uncertainty early."
    ]
  ]
];
