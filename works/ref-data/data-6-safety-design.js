/* AI Complete Reference — Security, Evaluation, Governance, System Design, Frontend/Backend
   Loaded by AI_Complete_Reference_2026.html */
(function(){
  window.AI_REF = window.AI_REF || { categories: [] };
  var C = window.AI_REF.categories;

  /* ═══════════════════════════════════════
     CATEGORY 21: Evaluation & Observability
     ═══════════════════════════════════════ */
  C.push({
    id:"evaluation", title:"Evaluation & Observability", icon:"📏",
    desc:"Tools and techniques for measuring LLM quality, tracing execution, monitoring production systems, and debugging AI applications.",
    items:[
      {name:"LangSmith",desc:"LangChain's tracing & evaluation platform. Debug chains, evaluate outputs, monitor production.",url:"https://smith.langchain.com/",relevance:["dev","senior","lead"],tags:["platform","essential"],provider:"LangChain"},
      {name:"Langfuse",desc:"Open-source LLM observability. Tracing, prompt management, evaluation, cost tracking.",url:"https://langfuse.com/",relevance:["dev","senior"],tags:["open-source"],provider:"Langfuse"},
      {name:"Arize Phoenix",desc:"AI observability and evaluation. Trace, evaluate, and improve LLM applications.",url:"https://phoenix.arize.com/",relevance:["senior","ml"],tags:["platform"],provider:"Arize"},
      {name:"Ragas",desc:"RAG evaluation framework. Measures faithfulness, relevance, context recall/precision.",url:"https://ragas.io/",relevance:["dev","senior","ml"],tags:["framework","essential"],provider:"Community"},
      {name:"TruLens",desc:"Evaluation and tracing for LLM apps. Feedback functions for quality measurement.",url:"https://www.trulens.org/",relevance:["senior","ml"],tags:["framework"],provider:"TruEra"},
      {name:"DeepEval",desc:"Unit testing framework for LLMs. CI/CD integration. 14+ evaluation metrics.",url:"https://docs.confident-ai.com/",relevance:["dev","senior","qa"],tags:["testing"],provider:"Confident AI"},
      {name:"Promptfoo",desc:"LLM evaluation and red teaming tool. CLI-first, CI/CD friendly, model comparison.",url:"https://promptfoo.dev/",relevance:["dev","senior","qa"],tags:["testing","open-source"],provider:"Community"},
      {name:"PromptLayer",desc:"Prompt management and evaluation platform. Version, test, and optimize prompts.",url:"https://promptlayer.com/",relevance:["dev","senior"],tags:["platform"],provider:"PromptLayer"},
      {name:"Helicone",desc:"Open-source LLM observability proxy. Request logging, cost tracking, rate limiting.",url:"https://helicone.ai/",relevance:["dev","senior","lead"],tags:["open-source"],provider:"Helicone"},
      {name:"OpenLLMetry",desc:"OpenTelemetry-based observability for LLM apps. Instrument LangChain, LlamaIndex, OpenAI.",url:"https://www.traceloop.com/openllmetry",relevance:["senior","architect"],tags:["open-source"],provider:"Traceloop"},
      {name:"LLM-as-Judge",desc:"Use strong LLM to evaluate outputs of another LLM. Scalable quality assessment.",url:"https://arxiv.org/abs/2306.05685",relevance:["dev","senior","ml"],tags:["technique"]},
      {name:"BLEU / ROUGE / BERTScore",desc:"Classic NLP metrics. BLEU for translation, ROUGE for summarization, BERTScore for semantic similarity.",url:"https://huggingface.co/spaces/evaluate-metric/bleu",relevance:["ml"],tags:["metrics"]},
      {name:"MMLU Benchmark",desc:"Massive Multitask Language Understanding. 57 subjects. Standard LLM capability test.",url:"https://arxiv.org/abs/2009.03300",relevance:["senior","ml","product"],tags:["benchmark"]},
      {name:"HumanEval / MBPP",desc:"Code generation benchmarks. Test coding capability of LLMs.",url:"https://github.com/openai/human-eval",relevance:["dev","senior","ml"],tags:["benchmark"]},
      {name:"MT-Bench",desc:"Multi-turn conversation benchmark. Tests dialogue quality and instruction following.",url:"https://arxiv.org/abs/2306.05685",relevance:["senior","ml"],tags:["benchmark"]},
      {name:"LMSYS Chatbot Arena",desc:"Community-driven LLM leaderboard using blind human preference voting.",url:"https://chat.lmsys.org/",relevance:["all"],tags:["benchmark"],provider:"LMSYS"},
      {name:"Latency Metrics (TTFT, TPS, E2E)",desc:"Time-to-First-Token, Tokens-Per-Second, End-to-End latency. Core production metrics.",url:"https://artificialanalysis.ai/",relevance:["senior","architect","lead"],tags:["metrics"]},
      {name:"Artificial Analysis",desc:"Independent LLM benchmarking. Compare speed, quality, and pricing across providers.",url:"https://artificialanalysis.ai/",relevance:["all"],tags:["benchmark"],provider:"Artificial Analysis"}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 22: Security & Safety
     ═══════════════════════════════════════ */
  C.push({
    id:"security", title:"AI Security & Safety", icon:"🛡️",
    desc:"Protecting AI systems from attacks, ensuring data privacy, preventing harmful outputs, and building trustworthy AI.",
    items:[
      {name:"OWASP Top 10 for LLMs",desc:"Top 10 security risks for LLM applications. Industry-standard threat reference.",url:"https://owasp.org/www-project-top-10-for-large-language-model-applications/",relevance:["all"],tags:["essential","reference"]},
      {name:"Prompt Injection (Direct)",desc:"Attacker crafts input to override system prompt. #1 LLM security risk.",url:"https://owasp.org/www-project-top-10-for-large-language-model-applications/",relevance:["all"],tags:["attack"]},
      {name:"Prompt Injection (Indirect)",desc:"Malicious content in external data sources manipulates LLM behavior. Harder to detect.",url:"https://arxiv.org/abs/2302.12173",relevance:["dev","senior","architect"],tags:["attack"]},
      {name:"Jailbreaking",desc:"Techniques to bypass LLM safety filters. DAN, roleplay, encoding tricks.",url:"https://www.jailbreakchat.com/",relevance:["dev","senior","qa"],tags:["attack"]},
      {name:"NeMo Guardrails",desc:"NVIDIA's toolkit for adding safety rails to LLM apps. Topical, safety, security rails.",url:"https://github.com/NVIDIA/NeMo-Guardrails",relevance:["dev","senior","architect"],tags:["framework"],provider:"NVIDIA"},
      {name:"Guardrails AI",desc:"Input/output validation framework. Pydantic-based validators for LLM responses.",url:"https://www.guardrailsai.com/",relevance:["dev","senior"],tags:["framework"],provider:"Guardrails AI"},
      {name:"Lakera Guard",desc:"AI security platform. Real-time prompt injection detection API.",url:"https://www.lakera.ai/",relevance:["senior","architect"],tags:["api"],provider:"Lakera"},
      {name:"Rebuff",desc:"Self-hardening prompt injection protection. Multi-layer detection.",url:"https://www.rebuff.ai/",relevance:["senior"],tags:["tool"],provider:"Community"},
      {name:"PII Detection / Redaction",desc:"Detect and remove personally identifiable information before sending to LLMs.",url:"https://microsoft.github.io/presidio/",relevance:["dev","senior","architect"],tags:["privacy"]},
      {name:"Microsoft Presidio",desc:"Open-source PII detection and anonymization. Supports 50+ PII entities.",url:"https://microsoft.github.io/presidio/",relevance:["dev","senior"],tags:["privacy","open-source"],provider:"Microsoft"},
      {name:"Differential Privacy",desc:"Mathematical framework for data privacy. Add noise to protect individual records.",url:"https://arxiv.org/abs/1702.07476",relevance:["ml","architect"],tags:["technique"]},
      {name:"Constitutional AI",desc:"Anthropic's approach to AI safety. Model self-critiques against ethical principles.",url:"https://arxiv.org/abs/2212.08073",relevance:["senior","ml","management"],tags:["technique"],provider:"Anthropic"},
      {name:"Red Teaming for LLMs",desc:"Adversarial testing of LLM systems. Find vulnerabilities before attackers do.",url:"https://learn.microsoft.com/en-us/azure/ai-services/openai/concepts/red-teaming",relevance:["senior","qa","lead","architect"],tags:["practice"]},
      {name:"LLM Watermarking",desc:"Embed invisible markers in AI-generated text for detection and attribution.",url:"https://arxiv.org/abs/2301.10226",relevance:["senior","ml"],tags:["technique"]},
      {name:"Content Filtering",desc:"Detect and block harmful, toxic, or inappropriate content in inputs and outputs.",url:"https://platform.openai.com/docs/guides/moderation",relevance:["dev","senior"],tags:["safety"]},
      {name:"API Security (Rate Limiting, Auth)",desc:"Protect LLM APIs with authentication, rate limiting, and abuse prevention.",url:"https://platform.openai.com/docs/guides/rate-limits",relevance:["dev","senior","architect"],tags:["infrastructure"]}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 23: AI Governance & Ethics
     ═══════════════════════════════════════ */
  C.push({
    id:"governance", title:"AI Governance & Ethics", icon:"⚖️",
    desc:"Frameworks, regulations, and best practices for responsible AI development and deployment.",
    items:[
      {name:"EU AI Act",desc:"World's first comprehensive AI regulation. Risk-based framework. Effective 2025-2026.",url:"https://artificialintelligenceact.eu/",relevance:["management","director","executive","product"],tags:["regulation"]},
      {name:"NIST AI Risk Management Framework",desc:"US framework for managing AI risks. Govern, Map, Measure, Manage approach.",url:"https://www.nist.gov/artificial-intelligence/executive-order-safe-secure-and-trustworthy-ai",relevance:["management","director","executive"],tags:["framework"]},
      {name:"GDPR for AI",desc:"EU data protection regulation applied to AI systems. Data minimization, right to explanation.",url:"https://gdpr.eu/",relevance:["senior","architect","management","director","executive"],tags:["regulation"]},
      {name:"SOC 2 for AI Systems",desc:"Security compliance framework. Trust service criteria applied to AI products.",url:"https://www.aicpa-cima.com/topic/audit-assurance/audit-and-assurance-greater-than-soc-2",relevance:["architect","management","director","executive"],tags:["compliance"]},
      {name:"HIPAA for AI in Healthcare",desc:"Health data regulations applied to AI. De-identification, business associate agreements.",url:"https://www.hhs.gov/hipaa/",relevance:["architect","management","director","executive"],tags:["compliance"]},
      {name:"Responsible AI Principles",desc:"Core principles — fairness, transparency, accountability, privacy, safety, inclusiveness.",url:"https://www.microsoft.com/en-us/ai/responsible-ai",relevance:["all"],tags:["principles"],provider:"Microsoft"},
      {name:"Bias Detection & Mitigation",desc:"Identify and reduce biases in training data, models, and outputs. Fairness metrics.",url:"https://aif360.mybluemix.net/",relevance:["senior","ml","product","management"],tags:["technique"]},
      {name:"AI Fairness 360 (AIF360)",desc:"IBM's open-source toolkit for detecting and mitigating bias in ML models.",url:"https://aif360.mybluemix.net/",relevance:["senior","ml"],tags:["tool"],provider:"IBM"},
      {name:"Explainability (XAI)",desc:"Make AI decisions interpretable. SHAP, LIME, attention visualization.",url:"https://shap.readthedocs.io/",relevance:["senior","ml","management","product"],tags:["technique"]},
      {name:"SHAP (SHapley Additive exPlanations)",desc:"Explain ML model predictions. Feature importance. Widely used for model interpretability.",url:"https://shap.readthedocs.io/",relevance:["senior","ml"],tags:["tool"]},
      {name:"Model Cards",desc:"Documentation standard for AI models — capabilities, limitations, intended use, biases.",url:"https://modelcards.withgoogle.com/about",relevance:["senior","ml","product","management"],tags:["standard"],provider:"Google"},
      {name:"AI Auditing",desc:"Independent assessment of AI systems for fairness, safety, and compliance.",url:"https://www.nist.gov/artificial-intelligence",relevance:["management","director","executive"],tags:["practice"]},
      {name:"Human Oversight Requirements",desc:"Ensuring meaningful human control over AI decisions. Escalation paths, override capabilities.",url:"https://artificialintelligenceact.eu/",relevance:["lead","management","director","executive","product"],tags:["practice"]},
      {name:"AI Impact Assessment",desc:"Evaluate potential risks and benefits before deploying AI systems. Required by EU AI Act.",url:"https://artificialintelligenceact.eu/",relevance:["management","director","executive","product"],tags:["practice"]}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 24: System Design Patterns
     ═══════════════════════════════════════ */
  C.push({
    id:"sysdesign", title:"AI System Design Patterns", icon:"🏛️",
    desc:"Architecture patterns and best practices for building robust, scalable, and maintainable AI applications.",
    items:[
      {name:"Streaming (Server-Sent Events)",desc:"Stream LLM responses token by token. SSE protocol for real-time UI updates.",url:"https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events",relevance:["dev","senior","architect"],tags:["pattern"]},
      {name:"WebSocket for Real-Time AI",desc:"Bidirectional communication for voice, real-time agents. Alternative to SSE for complex flows.",url:"https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API",relevance:["dev","senior"],tags:["pattern"]},
      {name:"Structured Output Schemas",desc:"Define JSON schemas for LLM outputs. Guarantee parseable responses for programmatic use.",url:"https://platform.openai.com/docs/guides/structured-outputs",relevance:["dev","senior"],tags:["pattern"]},
      {name:"Async Processing / Job Queues",desc:"Queue long-running AI tasks. Use Celery, BullMQ, or cloud queues for background processing.",url:"https://docs.celeryq.dev/",relevance:["dev","senior","architect"],tags:["pattern"]},
      {name:"Circuit Breaker Pattern",desc:"Protect against cascading failures when AI services are down. Fallback to simpler models or cached responses.",url:"https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker",relevance:["senior","architect"],tags:["pattern"]},
      {name:"Model Failover / Fallback",desc:"Automatic fallback to alternative models when primary is unavailable or slow.",url:"https://openrouter.ai/",relevance:["senior","architect"],tags:["pattern"]},
      {name:"Graceful Degradation",desc:"Reduce AI capabilities rather than failing completely. Simpler model → cached → static.",url:"https://learn.microsoft.com/en-us/azure/architecture/patterns/",relevance:["senior","architect"],tags:["pattern"]},
      {name:"Human-in-the-Loop (HITL)",desc:"Route uncertain AI decisions to humans. Approval gates, review queues, escalation flows.",url:"https://arxiv.org/abs/2212.09736",relevance:["senior","architect","product","management"],tags:["pattern"]},
      {name:"Caching Layers for AI",desc:"Multi-tier caching — exact match, semantic similarity, KV cache. Reduce cost and latency.",url:"https://gptcache.readthedocs.io/",relevance:["senior","architect"],tags:["pattern"]},
      {name:"Load Balancing for LLMs",desc:"Distribute requests across multiple model instances. Token-aware routing.",url:"https://www.nginx.com/",relevance:["architect"],tags:["infrastructure"]},
      {name:"Conversation Memory Management",desc:"Store, retrieve, and manage conversation history. Sliding window, summarization, vector memory.",url:"https://python.langchain.com/docs/how_to/chatbots_memory/",relevance:["dev","senior"],tags:["pattern"]},
      {name:"Context Window Optimization",desc:"Strategies for fitting relevant info in limited context. Summarize, compress, select.",url:"https://github.com/microsoft/LLMLingua",relevance:["dev","senior","architect"],tags:["pattern"]},
      {name:"Multi-Tenant AI Architecture",desc:"Serve multiple customers from shared AI infrastructure. Data isolation, rate limiting per tenant.",url:"https://learn.microsoft.com/en-us/azure/architecture/",relevance:["architect","management"],tags:["pattern"]},
      {name:"Event-Driven AI Pipelines",desc:"Trigger AI processing on events. Decouple ingestion from processing using message queues.",url:"https://kafka.apache.org/",relevance:["senior","architect"],tags:["pattern"]}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 25: Backend & Frontend for AI Apps
     ═══════════════════════════════════════ */
  C.push({
    id:"fullstack", title:"Backend & Frontend for AI Apps", icon:"🌐",
    desc:"Frameworks and tools for building the application layer around AI — APIs, UIs, state management, and deployment.",
    items:[
      /* Backend */
      {name:"FastAPI",desc:"Modern Python web framework. Async, auto-docs, Pydantic validation. #1 for AI APIs.",url:"https://fastapi.tiangolo.com/",relevance:["dev","senior","ml"],tags:["backend","python"],provider:"Community"},
      {name:"Flask",desc:"Lightweight Python web framework. Simple, flexible, widely used for ML serving.",url:"https://flask.palletsprojects.com/",relevance:["dev","senior"],tags:["backend","python"],provider:"Pallets"},
      {name:"Django",desc:"Full-featured Python web framework. ORM, admin, auth. Good for AI platforms with complex backends.",url:"https://www.djangoproject.com/",relevance:["dev","senior"],tags:["backend","python"],provider:"Django"},
      {name:"Node.js / Express",desc:"JavaScript runtime + web framework. Good for real-time AI apps, streaming, WebSockets.",url:"https://expressjs.com/",relevance:["dev","senior"],tags:["backend","javascript"],provider:"OpenJS"},
      {name:"Spring Boot",desc:"Java framework. Enterprise AI applications, microservices. Spring AI integration.",url:"https://spring.io/projects/spring-boot",relevance:["dev","senior"],tags:["backend","java"],provider:"VMware/Spring"},
      {name:"Celery",desc:"Distributed task queue for Python. Background processing for long-running AI tasks.",url:"https://docs.celeryq.dev/",relevance:["dev","senior"],tags:["backend","queue"],provider:"Community"},
      {name:"BullMQ",desc:"Redis-based queue for Node.js. Job scheduling, rate limiting, priorities.",url:"https://bullmq.io/",relevance:["dev","senior"],tags:["backend","queue"],provider:"Community"},
      {name:"Redis",desc:"In-memory data store. Caching, session storage, pub/sub, vector search for AI apps.",url:"https://redis.io/",relevance:["dev","senior","architect"],tags:["backend","cache"],provider:"Redis"},
      {name:"PostgreSQL + pgvector",desc:"The database combo for AI apps. Relational data + vector search in one place.",url:"https://www.postgresql.org/",relevance:["dev","senior","architect"],tags:["backend","database"],provider:"PostgreSQL"},

      /* Frontend */
      {name:"Streamlit",desc:"Build data/AI apps in pure Python. Fastest path from prototype to deployed app.",url:"https://streamlit.io/",relevance:["dev","ml","product"],tags:["frontend","python"],provider:"Snowflake"},
      {name:"Gradio",desc:"Build ML demos and interfaces quickly. File uploads, chat, API auto-generation.",url:"https://www.gradio.app/",relevance:["dev","ml"],tags:["frontend","python"],provider:"Hugging Face"},
      {name:"Chainlit",desc:"Build ChatGPT-like interfaces in Python. Streaming, file upload, human feedback.",url:"https://chainlit.io/",relevance:["dev","senior"],tags:["frontend","python"],provider:"Chainlit"},
      {name:"Next.js",desc:"React framework. Server-side rendering, API routes, edge functions. Full-stack AI apps.",url:"https://nextjs.org/",relevance:["dev","senior"],tags:["frontend","react"],provider:"Vercel"},
      {name:"Vercel AI SDK (React)",desc:"React hooks for AI — useChat, useCompletion. Streaming UI, model switching.",url:"https://sdk.vercel.ai/",relevance:["dev","senior"],tags:["frontend","react"],provider:"Vercel"},
      {name:"Panel (HoloViz)",desc:"Python dashboarding library. Interactive apps with any plotting library.",url:"https://panel.holoviz.org/",relevance:["dev","ml"],tags:["frontend","python"],provider:"HoloViz"},
      {name:"Mesop (Google)",desc:"Python web framework for building AI apps. Material Design, simple component model.",url:"https://google.github.io/mesop/",relevance:["dev"],tags:["frontend","python"],provider:"Google"},

      /* Deployment */
      {name:"Docker",desc:"Containerize AI applications. Reproducible environments. Foundation for deployment.",url:"https://www.docker.com/",relevance:["dev","senior","architect"],tags:["deployment"],provider:"Docker"},
      {name:"Kubernetes",desc:"Container orchestration for AI at scale. GPU scheduling, auto-scaling, service mesh.",url:"https://kubernetes.io/",relevance:["senior","architect"],tags:["deployment"],provider:"CNCF"},
      {name:"Terraform",desc:"Infrastructure as code. Provision GPU instances, databases, networking for AI systems.",url:"https://www.terraform.io/",relevance:["senior","architect"],tags:["deployment"],provider:"HashiCorp"}
    ]
  });

})();
