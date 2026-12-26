/* AI Complete Reference — Code Assistants, Platforms, Data Management, Multimodal AI
   Loaded by AI_Complete_Reference_2026.html */
(function(){
  window.AI_REF = window.AI_REF || { categories: [] };
  var C = window.AI_REF.categories;

  /* ═══════════════════════════════════════
     CATEGORY 17: AI Code Assistants & Dev Tools
     ═══════════════════════════════════════ */
  C.push({
    id:"codetools", title:"AI Code Assistants & Dev Tools", icon:"💻",
    desc:"AI-powered tools transforming software development — code completion, chat, autonomous coding agents, and more.",
    items:[
      {name:"GitHub Copilot",desc:"AI pair programmer by GitHub/OpenAI. Inline completion, chat, CLI, agent mode. Most widely adopted.",url:"https://github.com/features/copilot",relevance:["dev","qa","senior","lead"],tags:["essential","ide"],provider:"GitHub"},
      {name:"GitHub Copilot Chat",desc:"Conversational AI in VSCode/JetBrains. Explain code, generate tests, fix bugs, refactor.",url:"https://github.com/features/copilot",relevance:["dev","qa","senior"],tags:["essential","ide"],provider:"GitHub"},
      {name:"GitHub Copilot Agent Mode",desc:"Autonomous coding agent. Plans, implements, iterates. Handles multi-file changes.",url:"https://github.com/features/copilot",relevance:["dev","senior","lead"],tags:["agent","ide"],provider:"GitHub"},
      {name:"Cursor",desc:"AI-first code editor (VSCode fork). Inline edit, chat, codebase awareness, multi-file edits.",url:"https://cursor.sh/",relevance:["dev","senior"],tags:["ide"],provider:"Cursor"},
      {name:"Amazon Q Developer",desc:"AWS AI assistant (formerly CodeWhisperer). Code, security scanning, AWS integration.",url:"https://aws.amazon.com/q/developer/",relevance:["dev","senior"],tags:["ide"],provider:"AWS"},
      {name:"Cody (Sourcegraph)",desc:"AI coding assistant with codebase context. Understands your entire repository.",url:"https://sourcegraph.com/cody",relevance:["dev","senior"],tags:["ide"],provider:"Sourcegraph"},
      {name:"Tabnine",desc:"AI code assistant. Self-hosted option for enterprises. Code privacy focused.",url:"https://www.tabnine.com/",relevance:["dev","senior"],tags:["ide"],provider:"Tabnine"},
      {name:"Windsurf (formerly Codeium)",desc:"Free AI code assistant. IDE plugin with fast completions. Cascade AI agent.",url:"https://codeium.com/",relevance:["dev"],tags:["ide","free"],provider:"Codeium"},
      {name:"Continue.dev",desc:"Open-source AI code assistant. Customizable, model-agnostic, IDE plugin.",url:"https://continue.dev/",relevance:["dev","senior"],tags:["ide","open-source"],provider:"Continue"},
      {name:"JetBrains AI Assistant",desc:"AI features built into JetBrains IDEs. Code generation, explanation, refactoring.",url:"https://www.jetbrains.com/ai/",relevance:["dev","senior"],tags:["ide"],provider:"JetBrains"},
      {name:"Replit AI",desc:"AI in browser-based IDE. Code generation, debugging, deployment. Full development environment.",url:"https://replit.com/ai",relevance:["dev"],tags:["cloud-ide"],provider:"Replit"},
      {name:"Devin",desc:"Autonomous AI software engineer. Plans, codes, debugs, deploys. Full lifecycle.",url:"https://devin.ai/",relevance:["senior","lead","management"],tags:["agent"],provider:"Cognition"},
      {name:"OpenHands (OpenDevin)",desc:"Open-source AI software engineer. Autonomous coding agent you can self-host.",url:"https://github.com/All-Hands-AI/OpenHands",relevance:["senior","ml"],tags:["agent","open-source"],provider:"Community"},
      {name:"SWE-Agent",desc:"Princeton's autonomous software engineering agent. Solves GitHub issues autonomously.",url:"https://swe-agent.com/",relevance:["senior","ml"],tags:["agent","research"],provider:"Princeton"},
      {name:"Aider",desc:"AI pair programming in terminal. Git-aware, multi-file editing. Open source.",url:"https://aider.chat/",relevance:["dev","senior"],tags:["cli","open-source"],provider:"Community"},
      {name:"v0 by Vercel",desc:"AI-powered UI generator. Describe components, get React/Tailwind code. Rapid prototyping.",url:"https://v0.dev/",relevance:["dev","senior","product"],tags:["generator"],provider:"Vercel"},
      {name:"Bolt.new",desc:"AI full-stack app builder. Generate, edit, deploy web apps from prompts.",url:"https://bolt.new/",relevance:["dev","product"],tags:["generator"],provider:"StackBlitz"},
      {name:"Lovable (formerly GPT Engineer)",desc:"AI web app generator. Describe your app, get a deployed full-stack application.",url:"https://lovable.dev/",relevance:["product","dev"],tags:["generator"],provider:"Lovable"}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 18: AI Platforms & Cloud Services
     ═══════════════════════════════════════ */
  C.push({
    id:"platforms", title:"AI Platforms & Cloud Services", icon:"☁️",
    desc:"Cloud platforms, model hubs, and managed services for building, training, and deploying AI applications.",
    items:[
      {name:"OpenAI Platform",desc:"API access to GPT-4, o1, DALL-E, Whisper, embeddings. Assistants, fine-tuning, batch API.",url:"https://platform.openai.com/",relevance:["all"],tags:["api","essential"],provider:"OpenAI"},
      {name:"Azure AI Studio",desc:"Microsoft's unified AI platform. Deploy OpenAI, open-source models. Prompt flow, evaluation.",url:"https://ai.azure.com/",relevance:["senior","architect","management"],tags:["cloud"],provider:"Microsoft"},
      {name:"Google AI Studio",desc:"Gemini API access. Prompt design, tuning, embedding. Free tier available.",url:"https://aistudio.google.com/",relevance:["dev","senior"],tags:["api"],provider:"Google"},
      {name:"AWS SageMaker",desc:"Full ML platform — notebooks, training, hosting, monitoring. Deep AWS integration.",url:"https://aws.amazon.com/sagemaker/",relevance:["senior","architect","ml"],tags:["cloud"],provider:"AWS"},
      {name:"Hugging Face Hub",desc:"Largest model repository. 500K+ models, 100K+ datasets. Spaces for demos. Community hub.",url:"https://huggingface.co/",relevance:["all"],tags:["hub","essential"],provider:"Hugging Face"},
      {name:"Databricks",desc:"Unified analytics + AI platform. MosaicML integration, MLflow, Spark. Enterprise data+AI.",url:"https://www.databricks.com/",relevance:["senior","architect","ml","management"],tags:["platform"],provider:"Databricks"},
      {name:"Snowflake Cortex",desc:"AI features in Snowflake. Run LLMs on your data without moving it.",url:"https://www.snowflake.com/en/data-cloud/cortex/",relevance:["senior","architect"],tags:["platform"],provider:"Snowflake"},
      {name:"Lightning AI",desc:"Platform for building and deploying AI apps. PyTorch Lightning, LitServe, Studios.",url:"https://lightning.ai/",relevance:["dev","senior","ml"],tags:["platform"],provider:"Lightning AI"},
      {name:"Paperspace (by DigitalOcean)",desc:"GPU cloud for ML. Gradient notebooks, workflows. Affordable GPU instances.",url:"https://www.paperspace.com/",relevance:["dev","ml"],tags:["cloud"],provider:"DigitalOcean"},
      {name:"Lambda Labs",desc:"GPU cloud built for AI. H100, A100 clusters. On-demand and reserved.",url:"https://lambdalabs.com/",relevance:["ml","architect"],tags:["cloud"],provider:"Lambda"},
      {name:"CoreWeave",desc:"GPU-specialized cloud provider. Large-scale AI training infrastructure.",url:"https://www.coreweave.com/",relevance:["architect","ml"],tags:["cloud"],provider:"CoreWeave"},
      {name:"Run.ai",desc:"GPU orchestration and management. Optimize GPU utilization across teams.",url:"https://www.run.ai/",relevance:["architect","management"],tags:["platform"],provider:"Run.ai"},
      {name:"Weights & Biases Platform",desc:"ML experiment tracking, model registry, and dataset management. Full MLOps lifecycle.",url:"https://wandb.ai/",relevance:["dev","senior","ml"],tags:["platform"],provider:"W&B"},
      {name:"Comet ML",desc:"ML experiment tracking with LLM tracing. Debug, compare, optimize model performance.",url:"https://www.comet.com/",relevance:["senior","ml"],tags:["platform"],provider:"Comet"},
      {name:"OpenRouter",desc:"Unified API for 100+ LLMs. Single API key, automatic fallbacks, price comparison.",url:"https://openrouter.ai/",relevance:["dev","senior"],tags:["api","aggregator"],provider:"OpenRouter"}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 19: Data Management & Pipelines
     ═══════════════════════════════════════ */
  C.push({
    id:"data", title:"Data Management & Pipelines", icon:"📊",
    desc:"Tools and practices for data ingestion, processing, labeling, and pipeline orchestration — the fuel for AI systems.",
    items:[
      {name:"Unstructured.io",desc:"Universal document ETL. Parse PDF, DOCX, PPTX, HTML, images into structured chunks.",url:"https://unstructured.io/",relevance:["dev","senior","ml"],tags:["etl"],provider:"Unstructured"},
      {name:"LangChain Document Loaders",desc:"200+ document loaders — web, databases, APIs, files. Standardized document ingestion.",url:"https://python.langchain.com/docs/integrations/document_loaders/",relevance:["dev","senior"],tags:["etl"],provider:"LangChain"},
      {name:"Apache Kafka",desc:"Distributed event streaming platform. Real-time data pipelines for AI systems.",url:"https://kafka.apache.org/",relevance:["senior","architect"],tags:["streaming"],provider:"Apache"},
      {name:"Apache Spark",desc:"Large-scale data processing engine. Batch and stream. Foundation for Databricks.",url:"https://spark.apache.org/",relevance:["senior","ml","architect"],tags:["processing"],provider:"Apache"},
      {name:"dbt (data build tool)",desc:"Transform data in warehouse using SQL. Analytics engineering standard.",url:"https://www.getdbt.com/",relevance:["senior","ml"],tags:["transformation"],provider:"dbt Labs"},
      {name:"Fivetran",desc:"Automated data integration. 300+ connectors. Extract and load data from any source.",url:"https://www.fivetran.com/",relevance:["senior","architect"],tags:["etl"],provider:"Fivetran"},
      {name:"Delta Lake",desc:"Open-source data lakehouse storage layer. ACID transactions on data lakes.",url:"https://delta.io/",relevance:["senior","ml","architect"],tags:["storage"],provider:"Databricks"},
      {name:"Label Studio",desc:"Open-source data labeling platform. Text, image, audio, video annotation.",url:"https://labelstud.io/",relevance:["ml"],tags:["labeling"],provider:"Heartex"},
      {name:"Prodigy",desc:"Annotation tool by spaCy team. Active learning for efficient labeling.",url:"https://prodi.gy/",relevance:["ml"],tags:["labeling"],provider:"Explosion"},
      {name:"Snorkel",desc:"Programmatic data labeling. Write labeling functions instead of manual annotation.",url:"https://www.snorkel.org/",relevance:["senior","ml"],tags:["labeling"],provider:"Snorkel AI"},
      {name:"Argilla",desc:"Open-source data curation platform for LLMs. RLHF data collection and management.",url:"https://argilla.io/",relevance:["senior","ml"],tags:["curation"],provider:"Argilla"},
      {name:"DocETL",desc:"AI-powered document processing pipeline. Semantic extraction at scale.",url:"https://docetl.com/",relevance:["senior","ml"],tags:["etl"],provider:"Community"},
      {name:"Llamaparse",desc:"LlamaIndex's document parser. Best-in-class PDF, table, and image extraction for RAG.",url:"https://docs.llamaindex.ai/en/stable/llama_cloud/llama_parse/",relevance:["dev","senior"],tags:["parser"],provider:"LlamaIndex"}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 20: Multimodal AI
     ═══════════════════════════════════════ */
  C.push({
    id:"multimodal", title:"Multimodal AI", icon:"🎨",
    desc:"AI systems that work across text, images, audio, video, and 3D — the frontier of generative AI.",
    items:[
      /* Vision-Language */
      {name:"GPT-4V / GPT-4o Vision",desc:"OpenAI's vision capabilities. Analyze images, charts, screenshots, documents.",url:"https://platform.openai.com/docs/guides/vision",relevance:["all"],tags:["vision"],provider:"OpenAI"},
      {name:"Google Gemini Vision",desc:"Native multimodal model. Understand images, video, audio alongside text.",url:"https://deepmind.google/technologies/gemini/",relevance:["all"],tags:["vision"],provider:"Google"},
      {name:"Claude 3 Vision",desc:"Anthropic's vision capabilities. Strong at document understanding and chart analysis.",url:"https://docs.anthropic.com/en/docs/build-with-claude/vision",relevance:["all"],tags:["vision"],provider:"Anthropic"},

      /* Text-to-Image */
      {name:"DALL-E 3",desc:"OpenAI's image generation. High quality, prompt adherence. API available.",url:"https://openai.com/dall-e-3",relevance:["all"],tags:["image-gen"],provider:"OpenAI"},
      {name:"Midjourney",desc:"Premier AI art generator. Highest aesthetic quality. Discord and web interface.",url:"https://www.midjourney.com/",relevance:["all"],tags:["image-gen"],provider:"Midjourney"},
      {name:"Stable Diffusion (SDXL, SD3)",desc:"Open-source image generation. Fully local, customizable, fine-tunable.",url:"https://stability.ai/",relevance:["dev","senior","ml"],tags:["image-gen","open-source"],provider:"Stability AI"},
      {name:"Flux (by Black Forest Labs)",desc:"Open-source image model. High quality, fast generation. Successor to SD creators.",url:"https://blackforestlabs.ai/",relevance:["dev","senior"],tags:["image-gen","open-source"],provider:"Black Forest Labs"},
      {name:"Adobe Firefly",desc:"Adobe's AI image generation. Commercially safe, trained on licensed content.",url:"https://www.adobe.com/products/firefly.html",relevance:["all","product"],tags:["image-gen"],provider:"Adobe"},
      {name:"Ideogram",desc:"AI image generation with excellent text rendering capabilities.",url:"https://ideogram.ai/",relevance:["all"],tags:["image-gen"],provider:"Ideogram"},

      /* Text-to-Video */
      {name:"OpenAI Sora",desc:"AI video generation from text. High-fidelity, realistic motion and physics.",url:"https://openai.com/sora",relevance:["all"],tags:["video-gen"],provider:"OpenAI"},
      {name:"Runway Gen-3",desc:"Professional AI video tools. Text-to-video, image-to-video, video editing.",url:"https://runwayml.com/",relevance:["all","product"],tags:["video-gen"],provider:"Runway"},
      {name:"Pika",desc:"AI video generation and editing. Simple, fast, creative.",url:"https://pika.art/",relevance:["all"],tags:["video-gen"],provider:"Pika"},
      {name:"Kling AI",desc:"Video generation from Kuaishou. High-quality motion, diverse styles.",url:"https://klingai.com/",relevance:["all"],tags:["video-gen"],provider:"Kuaishou"},

      /* Audio */
      {name:"OpenAI Whisper",desc:"Open-source speech-to-text. Multilingual, robust. Available via API or self-hosted.",url:"https://openai.com/research/whisper",relevance:["dev","senior"],tags:["stt","open-source"],provider:"OpenAI"},
      {name:"ElevenLabs",desc:"Premier AI voice generation. Natural, emotional, cloneable voices. API available.",url:"https://elevenlabs.io/",relevance:["all"],tags:["tts"],provider:"ElevenLabs"},
      {name:"OpenAI TTS",desc:"Text-to-speech API. Natural voices (alloy, echo, fable, onyx, nova, shimmer).",url:"https://platform.openai.com/docs/guides/text-to-speech",relevance:["dev","senior"],tags:["tts"],provider:"OpenAI"},
      {name:"AssemblyAI",desc:"Speech-to-text API with summarization, sentiment, speaker diarization.",url:"https://www.assemblyai.com/",relevance:["dev","senior"],tags:["stt"],provider:"AssemblyAI"},
      {name:"Deepgram",desc:"Fast, accurate speech-to-text API. Real-time transcription. Enterprise grade.",url:"https://deepgram.com/",relevance:["dev","senior"],tags:["stt"],provider:"Deepgram"},
      {name:"Bark",desc:"Open-source text-to-audio. Speech, music, sound effects. By Suno.",url:"https://github.com/suno-ai/bark",relevance:["dev","ml"],tags:["tts","open-source"],provider:"Suno"},

      /* Music */
      {name:"Suno",desc:"AI music generation from text prompts. Full songs with vocals and instruments.",url:"https://suno.com/",relevance:["all"],tags:["music"],provider:"Suno"},
      {name:"Udio",desc:"AI music creation platform. Multiple genres, styles, and moods.",url:"https://www.udio.com/",relevance:["all"],tags:["music"],provider:"Udio"},

      /* Other Modalities */
      {name:"SAM (Segment Anything Model)",desc:"Meta's image segmentation model. Segment any object in any image. Zero-shot.",url:"https://segment-anything.com/",relevance:["dev","ml"],tags:["vision","open-source"],provider:"Meta"},
      {name:"Azure Document Intelligence",desc:"Extract text, tables, key-value pairs from documents. OCR + AI understanding.",url:"https://azure.microsoft.com/en-us/products/ai-services/ai-document-intelligence",relevance:["dev","senior"],tags:["ocr"],provider:"Microsoft"},
      {name:"Google Document AI",desc:"Document processing service. Classification, extraction, splitting.",url:"https://cloud.google.com/document-ai",relevance:["dev","senior"],tags:["ocr"],provider:"Google"},
      {name:"Tesseract OCR",desc:"Open-source OCR engine. 100+ languages. Foundation of many document processing pipelines.",url:"https://github.com/tesseract-ocr/tesseract",relevance:["dev"],tags:["ocr","open-source"],provider:"Google"}
    ]
  });

})();
