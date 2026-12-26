/* AI Complete Reference — Top 3 Rankings & Pricing Metadata
   Loaded by AI_Complete_Reference_2026.html */
(function(){
  window.AI_REF = window.AI_REF || {};

  /* Top 3 per category — based on industry adoption, community size, and usage in 2026 */
  window.AI_REF.top3 = {
    "foundations":["Transformers","PyTorch","Hugging Face Transformers"],
    "llms":["OpenAI GPT-4o","Anthropic Claude 3.5 Sonnet","Meta LLaMA 3.1 (405B/70B/8B)"],
    "embeddings":["OpenAI text-embedding-3-large","Sentence Transformers (all-MiniLM-L6-v2)","BGE (BAAI General Embedding)"],
    "tokenization":["BPE (Byte Pair Encoding)","tiktoken","SentencePiece"],
    "vectordb":["Pinecone","pgvector","Chroma"],
    "rag":["Naive RAG","Advanced RAG","Graph RAG"],
    "chunking":["Recursive Character Splitting","Semantic Chunking","Parent-Child Chunking"],
    "orchestration":["LangChain","LlamaIndex","Pydantic AI"],
    "agents":["LangGraph Agents","CrewAI","AutoGen (Microsoft)"],
    "prompting":["Chain-of-Thought (CoT)","System Prompts","Few-Shot Prompting"],
    "protocols":["MCP (Model Context Protocol)","A2A (Agent-to-Agent Protocol)","OpenAI API Standard"],
    "finetuning":["LoRA (Low-Rank Adaptation)","QLoRA","RLHF (Reinforcement Learning from Human Feedback)"],
    "serving":["vLLM","Ollama","AWS Bedrock"],
    "quantization":["GPTQ","GGUF / GGML","Flash Attention"],
    "mlops":["MLflow","Weights & Biases (W&B)","DVC (Data Version Control)"],
    "cost":["Semantic Caching","Model Routing","Batch Processing"],
    "codetools":["GitHub Copilot","Cursor","Amazon Q Developer"],
    "platforms":["OpenAI Platform","Hugging Face Hub","Azure AI Studio"],
    "data":["Unstructured.io","LangChain Document Loaders","Llamaparse"],
    "multimodal":["GPT-4V / GPT-4o Vision","DALL-E 3","OpenAI Whisper"],
    "evaluation":["LangSmith","Ragas","Promptfoo"],
    "security":["OWASP Top 10 for LLMs","NeMo Guardrails","Prompt Injection (Direct)"],
    "governance":["EU AI Act","Responsible AI Principles","Explainability (XAI)"],
    "sysdesign":["Streaming (Server-Sent Events)","Human-in-the-Loop (HITL)","Conversation Memory Management"],
    "fullstack":["FastAPI","Streamlit","Next.js"]
  };

  /* Pricing rules — applied in priority order by the engine
     "free"     = fully free / open-source / knowledge concept
     "paid"     = requires payment
     "freemium" = has free tier + paid plans */

  /* Provider-level pricing defaults */
  window.AI_REF.providerPricing = {
    "OpenAI":"freemium","Anthropic":"freemium","Google":"freemium","Cohere":"freemium",
    "Mistral AI":"freemium","GitHub":"freemium","Hugging Face":"freemium","LangChain":"freemium",
    "Pinecone":"freemium","Weaviate":"free","Zilliz":"freemium","Qdrant":"free",
    "Chroma":"free","LlamaIndex":"freemium","Meta":"free","Microsoft":"freemium",
    "AWS":"paid","NVIDIA":"freemium","deepset":"free","VMware/Spring":"free",
    "Vercel":"freemium","Stanford":"free","Community":"free","UKP Lab":"free",
    "BAAI":"free","Nomic AI":"free","Jina AI":"freemium","Voyage AI":"freemium",
    "Redis":"freemium","Elastic":"freemium","LanceDB":"free","Yahoo/Vespa":"free",
    "Neo4j":"freemium","Supabase":"freemium","SingleStore":"paid","MongoDB":"freemium",
    "CrewAI":"freemium","Phidata":"free","OpenBMB":"free","ETH Zurich":"free",
    "Mirascope":"free","Prefect":"freemium","Pydantic":"free",
    "Databricks":"paid","Snowflake":"paid","Lightning AI":"freemium",
    "DigitalOcean":"paid","Lambda":"paid","CoreWeave":"paid","Run.ai":"paid",
    "W&B":"freemium","Comet":"freemium","OpenRouter":"freemium",
    "Together AI":"freemium","Fireworks":"freemium","Groq":"freemium","Cerebras":"freemium",
    "Anyscale":"paid","Modal":"freemium","Replicate":"freemium",
    "Cursor":"freemium","Sourcegraph":"freemium","Tabnine":"freemium",
    "Codeium":"free","Continue":"free","JetBrains":"paid","Replit":"freemium",
    "Cognition":"paid","Unstructured":"freemium","Heartex":"free","Explosion":"paid",
    "Snorkel AI":"paid","Argilla":"free","Stability AI":"freemium",
    "Black Forest Labs":"free","Adobe":"paid","Ideogram":"freemium",
    "Runway":"freemium","Pika":"freemium","Kuaishou":"freemium",
    "ElevenLabs":"freemium","AssemblyAI":"freemium","Deepgram":"freemium","Suno":"freemium","Udio":"freemium",
    "Langfuse":"free","Arize":"freemium","Confident AI":"freemium","TruEra":"freemium",
    "PromptLayer":"freemium","Helicone":"free","Traceloop":"free",
    "LMSYS":"free","Artificial Analysis":"free",
    "Lakera":"freemium","Guardrails AI":"free",
    "IBM":"free","01.AI":"free","TII":"free","AI2":"free",
    "Midjourney":"paid","xAI":"freemium","Inflection":"free",
    "dbt Labs":"freemium","Apache":"free","Fivetran":"paid",
    "Iterative":"free","ClearML":"free","Dagster":"freemium",
    "LakeFS":"free","Great Expectations":"free",
    "Docker":"freemium","CNCF":"free","HashiCorp":"freemium",
    "OpenJS":"free","Pallets":"free","Django":"free","Chainlit":"free",
    "HoloViz":"free","PostgreSQL":"free",
    "Snowflake":"paid","StackBlitz":"freemium","Lovable":"freemium",
    "DeepSeek":"free","Alibaba":"free"
  };

  /* Tag-level pricing (knowledge = free) */
  window.AI_REF.freeKnowledgeTags = [
    "concept","algorithm","pattern","technique","field","architecture",
    "basic","essential","advanced","practice","standard","metrics",
    "benchmark","research","attack","regulation","compliance","principles",
    "safety","privacy","capability","specialized","recommended","reference",
    "guide","agent","format","streaming","infrastructure"
  ];

})();
