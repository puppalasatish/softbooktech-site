/* AI Complete Reference — Fine-tuning, Serving, Quantization, MLOps, Cost Optimization
   Loaded by AI_Complete_Reference_2026.html */
(function(){
  window.AI_REF = window.AI_REF || { categories: [] };
  var C = window.AI_REF.categories;

  /* ═══════════════════════════════════════
     CATEGORY 12: Fine-Tuning & Training
     ═══════════════════════════════════════ */
  C.push({
    id:"finetuning", title:"Fine-Tuning & Training", icon:"🎛️",
    desc:"Techniques and tools for adapting pre-trained models to specific domains, tasks, or behaviors.",
    items:[
      {name:"Full Fine-Tuning",desc:"Update all model parameters on your data. Highest quality but requires significant GPU resources.",url:"https://huggingface.co/docs/transformers/training",relevance:["ml"],tags:["technique"]},
      {name:"LoRA (Low-Rank Adaptation)",desc:"Train small adapter matrices instead of full model. 10-100x less memory. Most popular method.",url:"https://arxiv.org/abs/2106.09685",relevance:["dev","senior","ml"],tags:["technique","essential"]},
      {name:"QLoRA",desc:"Quantized LoRA — fine-tune 4-bit quantized model. Train 65B model on single 48GB GPU.",url:"https://arxiv.org/abs/2305.14314",relevance:["senior","ml"],tags:["technique"]},
      {name:"RLHF (Reinforcement Learning from Human Feedback)",desc:"Align model behavior using human preference data. How ChatGPT was trained to be helpful.",url:"https://huggingface.co/blog/rlhf",relevance:["senior","ml","product"],tags:["technique"]},
      {name:"DPO (Direct Preference Optimization)",desc:"Simpler alternative to RLHF. No reward model needed. Train directly on preference pairs.",url:"https://arxiv.org/abs/2305.18290",relevance:["senior","ml"],tags:["technique"]},
      {name:"ORPO (Odds Ratio Preference Optimization)",desc:"Single-stage alignment without reference model. Simpler than DPO.",url:"https://arxiv.org/abs/2403.07691",relevance:["ml"],tags:["technique"]},
      {name:"PEFT (Parameter-Efficient Fine-Tuning)",desc:"Hugging Face library implementing LoRA, QLoRA, prefix tuning, prompt tuning, and more.",url:"https://huggingface.co/docs/peft",relevance:["dev","senior","ml"],tags:["library"],provider:"Hugging Face"},
      {name:"Adapter Tuning",desc:"Insert small trainable adapter modules between frozen model layers.",url:"https://arxiv.org/abs/1902.00751",relevance:["ml"],tags:["technique"]},
      {name:"Prefix Tuning",desc:"Prepend trainable soft tokens to model input. Lightweight adaptation method.",url:"https://arxiv.org/abs/2101.00190",relevance:["ml"],tags:["technique"]},
      {name:"Instruction Tuning",desc:"Fine-tune on instruction-response pairs. How base models become chat models.",url:"https://arxiv.org/abs/2109.01652",relevance:["senior","ml"],tags:["technique"]},
      {name:"Unsloth",desc:"2-5x faster fine-tuning with 80% less memory. Optimized LoRA/QLoRA training.",url:"https://unsloth.ai/",relevance:["dev","senior","ml"],tags:["tool"],provider:"Unsloth"},
      {name:"Axolotl",desc:"User-friendly fine-tuning tool. YAML config, supports many architectures and methods.",url:"https://github.com/OpenAccess-AI-Collective/axolotl",relevance:["senior","ml"],tags:["tool"],provider:"Community"},
      {name:"Hugging Face TRL",desc:"Transformer Reinforcement Learning library. SFT, RLHF, DPO training made easy.",url:"https://huggingface.co/docs/trl",relevance:["senior","ml"],tags:["library"],provider:"Hugging Face"},
      {name:"OpenAI Fine-Tuning API",desc:"Fine-tune GPT-3.5/4o via API. Upload JSONL, train, deploy. No GPU management needed.",url:"https://platform.openai.com/docs/guides/fine-tuning",relevance:["dev","senior"],tags:["api"],provider:"OpenAI"},
      {name:"Synthetic Data Generation",desc:"Use strong models to generate training data for fine-tuning weaker models. Cost-effective.",url:"https://huggingface.co/blog/synthetic-data-save-costs",relevance:["senior","ml"],tags:["technique"]},
      {name:"Knowledge Distillation",desc:"Train smaller student model to mimic larger teacher model. Reduce size while preserving quality.",url:"https://arxiv.org/abs/1503.02531",relevance:["senior","ml","architect"],tags:["technique"]}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 13: Model Serving & Inference
     ═══════════════════════════════════════ */
  C.push({
    id:"serving", title:"Model Serving & Inference", icon:"⚙️",
    desc:"Infrastructure for running LLMs in production — from self-hosted solutions to cloud APIs and edge deployment.",
    items:[
      /* Self-Hosted */
      {name:"vLLM",desc:"High-throughput LLM serving engine. PagedAttention, continuous batching. Industry standard for self-hosted.",url:"https://vllm.ai/",relevance:["senior","architect","ml"],tags:["self-hosted","essential"],provider:"UC Berkeley"},
      {name:"TGI (Text Generation Inference)",desc:"Hugging Face's production LLM server. Tensor parallelism, quantization, streaming.",url:"https://huggingface.co/docs/text-generation-inference",relevance:["senior","architect","ml"],tags:["self-hosted"],provider:"Hugging Face"},
      {name:"Triton Inference Server",desc:"NVIDIA's model serving platform. Multi-framework, multi-GPU, dynamic batching.",url:"https://developer.nvidia.com/triton-inference-server",relevance:["architect","ml"],tags:["self-hosted"],provider:"NVIDIA"},
      {name:"TensorRT-LLM",desc:"NVIDIA's LLM optimization library. Maximum performance on NVIDIA GPUs.",url:"https://github.com/NVIDIA/TensorRT-LLM",relevance:["architect","ml"],tags:["optimization"],provider:"NVIDIA"},
      {name:"Ollama",desc:"Run LLMs locally with one command. Simplest local deployment. Mac, Linux, Windows.",url:"https://ollama.com/",relevance:["all"],tags:["local","essential"],provider:"Ollama"},
      {name:"LM Studio",desc:"Desktop app for running local LLMs. GUI for model management. OpenAI-compatible API.",url:"https://lmstudio.ai/",relevance:["all"],tags:["local","gui"],provider:"LM Studio"},
      {name:"llama.cpp",desc:"C/C++ LLM inference. CPU and GPU. Foundation for GGUF ecosystem.",url:"https://github.com/ggerganov/llama.cpp",relevance:["dev","senior","ml"],tags:["local","open-source"],provider:"Community"},
      {name:"GPT4All",desc:"Ecosystem for running LLMs anywhere. Desktop app + library. Privacy-focused.",url:"https://gpt4all.io/",relevance:["dev"],tags:["local"],provider:"Nomic AI"},
      {name:"LocalAI",desc:"Self-hosted OpenAI-compatible API. Run any model locally as drop-in replacement.",url:"https://localai.io/",relevance:["dev","senior"],tags:["local","self-hosted"],provider:"Community"},

      /* Cloud / API */
      {name:"NVIDIA NIM",desc:"NVIDIA's optimized inference microservices. Deploy models as containers with maximum performance.",url:"https://www.nvidia.com/en-us/ai/",relevance:["architect","ml"],tags:["cloud"],provider:"NVIDIA"},
      {name:"AWS Bedrock",desc:"Managed AI service with multiple model providers (Anthropic, Meta, Cohere). No infrastructure to manage.",url:"https://aws.amazon.com/bedrock/",relevance:["senior","architect","management"],tags:["cloud","managed"],provider:"AWS"},
      {name:"Azure OpenAI Service",desc:"OpenAI models on Azure infrastructure. Enterprise security, compliance, VNet support.",url:"https://azure.microsoft.com/en-us/products/ai-services/openai-service",relevance:["senior","architect","management"],tags:["cloud","managed"],provider:"Microsoft"},
      {name:"Google Vertex AI",desc:"Google's ML platform. Gemini models, custom training, model garden, endpoints.",url:"https://cloud.google.com/vertex-ai",relevance:["senior","architect","management"],tags:["cloud","managed"],provider:"Google"},
      {name:"Together AI",desc:"Fast inference API. Open-source models at scale. Competitive pricing.",url:"https://www.together.ai/",relevance:["dev","senior"],tags:["cloud"],provider:"Together AI"},
      {name:"Fireworks AI",desc:"Fast model inference. Open-source models. Function calling, JSON mode support.",url:"https://fireworks.ai/",relevance:["dev","senior"],tags:["cloud"],provider:"Fireworks"},
      {name:"Groq",desc:"Ultra-fast inference using custom LPU hardware. Fastest token generation available.",url:"https://groq.com/",relevance:["dev","senior","architect"],tags:["cloud","fast"],provider:"Groq"},
      {name:"Cerebras",desc:"Wafer-scale AI chips. Extremely fast inference. Largest AI processor ever built.",url:"https://www.cerebras.net/",relevance:["senior","architect"],tags:["cloud","hardware"],provider:"Cerebras"},
      {name:"Anyscale",desc:"Managed Ray platform. Scalable LLM inference and fine-tuning.",url:"https://www.anyscale.com/",relevance:["architect","ml"],tags:["cloud"],provider:"Anyscale"},
      {name:"Modal",desc:"Serverless cloud for AI. Pay-per-use GPU compute. Python-native.",url:"https://modal.com/",relevance:["dev","senior"],tags:["cloud","serverless"],provider:"Modal"},
      {name:"Replicate",desc:"Run ML models via API. Turn any model into a production API endpoint.",url:"https://replicate.com/",relevance:["dev","senior"],tags:["cloud"],provider:"Replicate"},
      {name:"Hugging Face Inference Endpoints",desc:"Deploy any HF model as dedicated inference endpoint. Auto-scaling, GPU selection.",url:"https://huggingface.co/inference-endpoints",relevance:["dev","senior"],tags:["cloud"],provider:"Hugging Face"}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 14: Quantization & Optimization
     ═══════════════════════════════════════ */
  C.push({
    id:"quantization", title:"Quantization & Optimization", icon:"📉",
    desc:"Techniques for reducing model size and increasing inference speed while maintaining quality. Essential for cost-effective deployment.",
    items:[
      {name:"GPTQ",desc:"Post-training quantization to 4/8-bit. Good quality, GPU-optimized inference.",url:"https://arxiv.org/abs/2210.17323",relevance:["senior","ml","architect"],tags:["technique"]},
      {name:"AWQ (Activation-Aware Weight Quantization)",desc:"4-bit quantization preserving important weights. Often better quality than GPTQ.",url:"https://arxiv.org/abs/2306.00978",relevance:["senior","ml"],tags:["technique"]},
      {name:"GGUF / GGML",desc:"Quantization format for CPU/GPU inference via llama.cpp. Q4_K_M, Q5_K_M, Q8_0 variants.",url:"https://github.com/ggerganov/ggml",relevance:["dev","senior","ml"],tags:["format"]},
      {name:"BitsAndBytes (4-bit / 8-bit)",desc:"Hugging Face library for on-the-fly quantization. NF4, FP4 datatypes. QLoRA foundation.",url:"https://github.com/TimDettmers/bitsandbytes",relevance:["dev","senior","ml"],tags:["library"],provider:"Community"},
      {name:"ExLlamaV2",desc:"Extremely fast GPTQ inference engine. Optimized for consumer GPUs.",url:"https://github.com/turboderp/exllamav2",relevance:["ml"],tags:["tool"],provider:"Community"},
      {name:"ONNX Runtime",desc:"Cross-platform ML inference engine. Optimize any framework model for production.",url:"https://onnxruntime.ai/",relevance:["senior","architect"],tags:["runtime"],provider:"Microsoft"},
      {name:"TensorRT",desc:"NVIDIA's deep learning optimizer and runtime. Maximum GPU inference performance.",url:"https://developer.nvidia.com/tensorrt",relevance:["architect","ml"],tags:["runtime"],provider:"NVIDIA"},
      {name:"Flash Attention",desc:"IO-aware attention algorithm. 2-4x faster, less memory. Now standard in most models.",url:"https://github.com/Dao-AILab/flash-attention",relevance:["senior","ml"],tags:["algorithm"]},
      {name:"Paged Attention",desc:"Virtual memory for attention KV cache. Enables efficient batching in vLLM.",url:"https://arxiv.org/abs/2309.06180",relevance:["senior","ml","architect"],tags:["algorithm"]},
      {name:"Continuous Batching",desc:"Dynamically add/remove requests from batch during generation. Maximizes GPU utilization.",url:"https://www.anyscale.com/blog/continuous-batching-llm-inference",relevance:["architect","ml"],tags:["technique"]},
      {name:"Speculative Decoding",desc:"Use small draft model to propose tokens, large model verifies. Faster without quality loss.",url:"https://arxiv.org/abs/2302.01318",relevance:["senior","ml"],tags:["technique"]},
      {name:"Pruning",desc:"Remove unnecessary weights/neurons from models. Reduce size while maintaining performance.",url:"https://pytorch.org/tutorials/intermediate/pruning_tutorial.html",relevance:["ml"],tags:["technique"]},
      {name:"FP8 Training & Inference",desc:"8-bit floating point for faster training and inference on modern GPUs (H100, MI300).",url:"https://developer.nvidia.com/blog/nvidia-arm-and-intel-publish-fp8-specification-for-standardization-as-an-interchange-format-for-ai/",relevance:["ml","architect"],tags:["technique"]}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 15: MLOps & LLMOps
     ═══════════════════════════════════════ */
  C.push({
    id:"mlops", title:"MLOps & LLMOps", icon:"🔄",
    desc:"Operationalizing ML and LLM systems — experiment tracking, CI/CD for models, feature stores, and production workflows.",
    items:[
      {name:"MLflow",desc:"Open-source platform for ML lifecycle. Tracking, models, registry, deployment. Industry standard.",url:"https://mlflow.org/",relevance:["dev","senior","ml","lead"],tags:["platform"],provider:"Databricks"},
      {name:"Weights & Biases (W&B)",desc:"Experiment tracking, model registry, dataset versioning. Beautiful dashboards. Enterprise-grade.",url:"https://wandb.ai/",relevance:["dev","senior","ml"],tags:["platform"],provider:"W&B"},
      {name:"Neptune",desc:"Metadata store for MLOps. Experiment tracking, model registry, monitoring.",url:"https://neptune.ai/",relevance:["ml"],tags:["platform"],provider:"Neptune"},
      {name:"DVC (Data Version Control)",desc:"Git for data and models. Version datasets, track experiments, build pipelines.",url:"https://dvc.org/",relevance:["dev","senior","ml"],tags:["tool"],provider:"Iterative"},
      {name:"ClearML",desc:"End-to-end MLOps platform. Auto-logging, pipeline orchestration, model serving.",url:"https://clear.ml/",relevance:["ml"],tags:["platform"],provider:"ClearML"},
      {name:"Kubeflow",desc:"ML toolkit for Kubernetes. Pipelines, notebooks, training operators, serving.",url:"https://www.kubeflow.org/",relevance:["architect","ml"],tags:["platform"],provider:"Google"},
      {name:"Apache Airflow",desc:"Workflow orchestration platform. Schedule and monitor data/ML pipelines.",url:"https://airflow.apache.org/",relevance:["dev","senior","ml"],tags:["orchestration"],provider:"Apache"},
      {name:"Prefect",desc:"Modern workflow orchestration. Python-native, easy to use alternative to Airflow.",url:"https://www.prefect.io/",relevance:["dev","senior","ml"],tags:["orchestration"],provider:"Prefect"},
      {name:"Dagster",desc:"Data orchestration platform. Asset-based approach. Software-defined data pipelines.",url:"https://dagster.io/",relevance:["dev","senior","ml"],tags:["orchestration"],provider:"Dagster"},
      {name:"Feast (Feature Store)",desc:"Open-source feature store. Manage features for training and serving consistently.",url:"https://feast.dev/",relevance:["senior","ml","architect"],tags:["feature-store"],provider:"Community"},
      {name:"Tecton",desc:"Enterprise feature platform. Real-time feature serving at scale.",url:"https://www.tecton.ai/",relevance:["architect","ml"],tags:["feature-store"],provider:"Tecton"},
      {name:"LakeFS",desc:"Git-like version control for data lakes. Branch, commit, merge data versions.",url:"https://lakefs.io/",relevance:["senior","ml"],tags:["data-versioning"],provider:"LakeFS"},
      {name:"Great Expectations",desc:"Data quality and validation framework. Test your data like you test your code.",url:"https://greatexpectations.io/",relevance:["dev","senior","ml"],tags:["data-quality"],provider:"Great Expectations"},
      {name:"Model Registry Patterns",desc:"Version, stage, and promote model artifacts. Staging → Canary → Production workflows.",url:"https://mlflow.org/docs/latest/model-registry.html",relevance:["senior","ml","lead","architect"],tags:["pattern"]},
      {name:"A/B Testing for LLMs",desc:"Compare model versions in production. Split traffic, measure quality metrics, promote winners.",url:"https://www.confident-ai.com/blog/llm-ab-testing",relevance:["senior","lead","product"],tags:["practice"]},
      {name:"Ray",desc:"Distributed computing framework. Scale ML training, serving, and data processing.",url:"https://www.ray.io/",relevance:["senior","architect","ml"],tags:["infrastructure"],provider:"Anyscale"}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 16: Cost Optimization
     ═══════════════════════════════════════ */
  C.push({
    id:"cost", title:"Cost Optimization", icon:"💰",
    desc:"Strategies and techniques for reducing AI infrastructure and API costs without sacrificing quality.",
    items:[
      {name:"Semantic Caching",desc:"Cache responses for semantically similar queries. Avoid redundant LLM calls. Use embeddings for similarity.",url:"https://gptcache.readthedocs.io/",relevance:["senior","architect","management"],tags:["technique"]},
      {name:"KV Cache Optimization",desc:"Optimize key-value attention cache. Reduce memory usage for long conversations.",url:"https://arxiv.org/abs/2309.06180",relevance:["senior","ml","architect"],tags:["technique"]},
      {name:"Prompt Compression",desc:"Reduce token count in prompts while preserving meaning. LLMLingua, selective context.",url:"https://github.com/microsoft/LLMLingua",relevance:["senior","architect"],tags:["technique"],provider:"Microsoft"},
      {name:"Model Routing",desc:"Route simple queries to cheap models, complex queries to expensive ones. Cost-quality balance.",url:"https://martian.ai/",relevance:["senior","architect","management"],tags:["pattern"]},
      {name:"Token Budgeting",desc:"Set per-request and per-user token limits. Monitor and alert on usage spikes.",url:"https://platform.openai.com/docs/guides/rate-limits",relevance:["lead","management","architect"],tags:["practice"]},
      {name:"Batch Processing",desc:"Group non-urgent requests into batches. Better throughput, lower per-token cost.",url:"https://platform.openai.com/docs/guides/batch",relevance:["senior","architect"],tags:["technique"]},
      {name:"Spot/Preemptible Instances",desc:"Use spot GPU instances for training — up to 90% cost reduction. Handle interruptions.",url:"https://aws.amazon.com/ec2/spot/",relevance:["architect","ml","management"],tags:["infrastructure"]},
      {name:"Distillation for Cost",desc:"Train small specialized model on outputs of large model. 10-100x cheaper inference.",url:"https://arxiv.org/abs/1503.02531",relevance:["senior","ml","architect"],tags:["technique"]},
      {name:"Output Token Limits",desc:"Set max_tokens to control response length. Prevent runaway costs from verbose outputs.",url:"https://platform.openai.com/docs/api-reference/chat/create",relevance:["dev","senior"],tags:["practice"]},
      {name:"Caching Strategies (Exact Match)",desc:"Cache identical prompts/responses. Simple but effective for repetitive workloads.",url:"https://redis.io/",relevance:["dev","senior","architect"],tags:["technique"]},
      {name:"GPTCache",desc:"Semantic cache for LLM queries. Redis-compatible. Multiple embedding + cache backends.",url:"https://gptcache.readthedocs.io/",relevance:["senior","architect"],tags:["tool"],provider:"Community"},
      {name:"Cost Monitoring Dashboards",desc:"Track spend per model, per user, per feature. OpenAI usage page, LangSmith, Helicone.",url:"https://platform.openai.com/usage",relevance:["lead","management","director","executive"],tags:["practice"]}
    ]
  });

})();
