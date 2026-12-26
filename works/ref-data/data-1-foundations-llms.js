/* AI Complete Reference — Foundations, LLMs, Embeddings, Tokenization
   Loaded by AI_Complete_Reference_2026.html */
(function(){
  window.AI_REF = window.AI_REF || { categories: [] };
  var C = window.AI_REF.categories;

  /* ═══════════════════════════════════════
     CATEGORY 1: AI & ML Foundations
     ═══════════════════════════════════════ */
  C.push({
    id:"foundations", title:"AI & Machine Learning Foundations", icon:"🎓",
    desc:"Core concepts every AI practitioner must understand — from classical ML to deep learning architectures.",
    items:[
      {name:"Supervised Learning",desc:"Learning from labeled data — classification & regression. Foundation of most production ML.",url:"https://scikit-learn.org/stable/supervised_learning.html",relevance:["all"],tags:["concept"]},
      {name:"Unsupervised Learning",desc:"Discovering patterns in unlabeled data — clustering, dimensionality reduction, anomaly detection.",url:"https://scikit-learn.org/stable/unsupervised_learning.html",relevance:["all"],tags:["concept"]},
      {name:"Reinforcement Learning",desc:"Agents learn by interacting with environments and receiving rewards. Used in RLHF for LLMs.",url:"https://gymnasium.farama.org/",relevance:["all"],tags:["concept"]},
      {name:"Transfer Learning",desc:"Reusing pre-trained model knowledge for new tasks. Foundation of modern LLM usage.",url:"https://huggingface.co/docs/transformers/training",relevance:["all"],tags:["concept"]},
      {name:"Neural Networks",desc:"Interconnected layers of neurons — the building block of deep learning.",url:"https://pytorch.org/tutorials/beginner/basics/buildmodel_tutorial.html",relevance:["all"],tags:["concept"]},
      {name:"Transformers",desc:"Attention-based architecture powering all modern LLMs. Introduced in 'Attention Is All You Need' (2017).",url:"https://arxiv.org/abs/1706.03762",relevance:["all"],tags:["architecture"]},
      {name:"CNNs (Convolutional Neural Networks)",desc:"Specialized for image/spatial data processing. Used in computer vision.",url:"https://pytorch.org/tutorials/beginner/blitz/cifar10_tutorial.html",relevance:["dev","ml"],tags:["architecture"]},
      {name:"RNNs / LSTMs",desc:"Sequential data processing networks. Largely superseded by transformers for NLP.",url:"https://colah.github.io/posts/2015-08-Understanding-LSTMs/",relevance:["dev","ml"],tags:["architecture"]},
      {name:"GANs (Generative Adversarial Networks)",desc:"Two networks (generator + discriminator) competing to create realistic data.",url:"https://arxiv.org/abs/1406.2661",relevance:["senior","ml"],tags:["architecture"]},
      {name:"Diffusion Models",desc:"Generative models that learn to denoise data. Powers Stable Diffusion, DALL-E, Sora.",url:"https://arxiv.org/abs/2006.11239",relevance:["senior","ml"],tags:["architecture"]},
      {name:"VAEs (Variational Autoencoders)",desc:"Generative models learning latent representations. Used for data generation & compression.",url:"https://arxiv.org/abs/1312.6114",relevance:["ml"],tags:["architecture"]},
      {name:"State Space Models (Mamba)",desc:"Alternative to transformers with linear scaling. Mamba architecture gaining traction.",url:"https://arxiv.org/abs/2312.00752",relevance:["senior","ml"],tags:["architecture"]},
      {name:"Mixture of Experts (MoE)",desc:"Architecture routing inputs to specialized sub-networks. Used in Mixtral, GPT-4.",url:"https://arxiv.org/abs/2401.04088",relevance:["senior","ml","architect"],tags:["architecture"]},
      {name:"Attention Mechanism",desc:"Core innovation allowing models to focus on relevant parts of input. Self-attention, cross-attention, multi-head.",url:"https://jalammar.github.io/illustrated-transformer/",relevance:["dev","ml"],tags:["concept"]},
      {name:"Natural Language Processing (NLP)",desc:"AI field dealing with human language understanding and generation.",url:"https://huggingface.co/learn/nlp-course",relevance:["all"],tags:["field"]},
      {name:"Computer Vision (CV)",desc:"AI field for image/video understanding — detection, segmentation, generation.",url:"https://pytorch.org/vision/stable/index.html",relevance:["all"],tags:["field"]},
      {name:"PyTorch",desc:"Leading deep learning framework by Meta. Dynamic computation graphs, research-friendly.",url:"https://pytorch.org/",relevance:["dev","ml"],tags:["framework"]},
      {name:"TensorFlow / Keras",desc:"Google's ML framework. Keras provides high-level API. Strong production deployment story.",url:"https://www.tensorflow.org/",relevance:["dev","ml"],tags:["framework"]},
      {name:"JAX",desc:"Google's high-performance ML framework with automatic differentiation and XLA compilation.",url:"https://jax.readthedocs.io/",relevance:["ml"],tags:["framework"]},
      {name:"scikit-learn",desc:"Classical ML library — classification, regression, clustering, preprocessing. Python standard.",url:"https://scikit-learn.org/",relevance:["dev","ml"],tags:["framework"]},
      {name:"Hugging Face Transformers",desc:"The hub for pre-trained models. 500K+ models, datasets, spaces. Industry standard.",url:"https://huggingface.co/",relevance:["dev","ml","senior"],tags:["platform","framework"]},
      {name:"NumPy / Pandas",desc:"Foundational Python libraries for numerical computing and data manipulation.",url:"https://numpy.org/",relevance:["dev","ml"],tags:["tool"]},
      {name:"Statistics & Probability",desc:"Mathematical foundation — distributions, hypothesis testing, Bayesian inference, A/B testing.",url:"https://www.khanacademy.org/math/statistics-probability",relevance:["all"],tags:["concept"]},
      {name:"Linear Algebra",desc:"Vectors, matrices, tensor operations — the math behind neural networks.",url:"https://www.3blue1brown.com/topics/linear-algebra",relevance:["dev","ml"],tags:["concept"]}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 2: Large Language Models (LLMs)
     ═══════════════════════════════════════ */
  C.push({
    id:"llms", title:"Large Language Models (LLMs)", icon:"🤖",
    desc:"Comprehensive directory of proprietary and open-source LLMs — the engines powering modern AI applications.",
    items:[
      /* — Proprietary LLMs — */
      {name:"OpenAI GPT-4o",desc:"Most capable multimodal model from OpenAI. Text, vision, audio. 128K context.",url:"https://openai.com/gpt-4",relevance:["all"],tags:["proprietary","multimodal"],provider:"OpenAI"},
      {name:"OpenAI GPT-4o mini",desc:"Cost-efficient smaller model. Great for high-volume tasks.",url:"https://openai.com/",relevance:["all"],tags:["proprietary"],provider:"OpenAI"},
      {name:"OpenAI o1 / o3",desc:"Reasoning models — chain-of-thought internally before responding. Best for math, code, logic.",url:"https://openai.com/",relevance:["all"],tags:["proprietary","reasoning"],provider:"OpenAI"},
      {name:"OpenAI o4-mini",desc:"Latest efficient reasoning model (2025). Excellent cost/performance ratio.",url:"https://openai.com/",relevance:["all"],tags:["proprietary","reasoning"],provider:"OpenAI"},
      {name:"Anthropic Claude 3.5 Sonnet",desc:"Strong coding & analysis model. 200K context. Powers Claude.ai and API.",url:"https://www.anthropic.com/claude",relevance:["all"],tags:["proprietary"],provider:"Anthropic"},
      {name:"Anthropic Claude 3 Opus",desc:"Most capable Claude model for complex reasoning tasks.",url:"https://www.anthropic.com/claude",relevance:["all"],tags:["proprietary"],provider:"Anthropic"},
      {name:"Anthropic Claude 3 Haiku",desc:"Fastest, most affordable Claude model for simple tasks.",url:"https://www.anthropic.com/claude",relevance:["all"],tags:["proprietary"],provider:"Anthropic"},
      {name:"Anthropic Claude 4 Opus",desc:"Latest flagship from Anthropic (2026). Extended thinking, superior coding.",url:"https://www.anthropic.com/claude",relevance:["all"],tags:["proprietary"],provider:"Anthropic"},
      {name:"Google Gemini 2.0 Flash",desc:"Google's efficient multimodal model. Fast responses, strong tool use.",url:"https://deepmind.google/technologies/gemini/",relevance:["all"],tags:["proprietary","multimodal"],provider:"Google"},
      {name:"Google Gemini 1.5 Pro",desc:"1M token context window. Excellent for long document processing.",url:"https://deepmind.google/technologies/gemini/",relevance:["all"],tags:["proprietary"],provider:"Google"},
      {name:"Google Gemini Ultra",desc:"Google's most capable model for complex reasoning.",url:"https://deepmind.google/technologies/gemini/",relevance:["all"],tags:["proprietary"],provider:"Google"},
      {name:"Cohere Command R+",desc:"Enterprise-focused LLM optimized for RAG and tool use. Strong multilingual.",url:"https://cohere.com/",relevance:["senior","architect","product"],tags:["proprietary"],provider:"Cohere"},
      {name:"Amazon Titan",desc:"AWS's native LLM family. Text, image, embeddings. Integrated with Bedrock.",url:"https://aws.amazon.com/bedrock/titan/",relevance:["senior","architect"],tags:["proprietary"],provider:"AWS"},
      {name:"xAI Grok",desc:"Elon Musk's AI model. Real-time information access, less content restrictions.",url:"https://x.ai/",relevance:["all"],tags:["proprietary"],provider:"xAI"},
      {name:"Inflection Pi",desc:"Conversational AI focused on empathy and helpfulness.",url:"https://inflection.ai/",relevance:["product"],tags:["proprietary"],provider:"Inflection"},

      /* — Open Source LLMs — */
      {name:"Meta LLaMA 3.1 (405B/70B/8B)",desc:"Meta's flagship open model family. Industry-leading open-source performance.",url:"https://llama.meta.com/",relevance:["all"],tags:["open-source"],provider:"Meta"},
      {name:"Meta LLaMA 3.2 (Vision)",desc:"Multimodal LLaMA — text + vision capabilities. 11B and 90B variants.",url:"https://llama.meta.com/",relevance:["senior","ml"],tags:["open-source","multimodal"],provider:"Meta"},
      {name:"Mistral Large / Medium / Small",desc:"French AI lab. Excellent performance-to-size ratio. Strong coding.",url:"https://mistral.ai/",relevance:["all"],tags:["open-source"],provider:"Mistral AI"},
      {name:"Mixtral 8x7B / 8x22B",desc:"Mixture-of-Experts architecture. Sparse activation = faster inference.",url:"https://mistral.ai/",relevance:["senior","ml"],tags:["open-source","moe"],provider:"Mistral AI"},
      {name:"Mistral Codestral",desc:"Code-specialized model from Mistral. Supports 80+ programming languages.",url:"https://mistral.ai/",relevance:["dev","senior"],tags:["open-source","code"],provider:"Mistral AI"},
      {name:"Microsoft Phi-3 / Phi-3.5",desc:"Small language models (3.8B, 7B, 14B). Excellent for edge/mobile deployment.",url:"https://azure.microsoft.com/en-us/products/phi/",relevance:["dev","senior","architect"],tags:["open-source","small"],provider:"Microsoft"},
      {name:"Google Gemma 2 (2B/9B/27B)",desc:"Lightweight open models from Google. Built from Gemini research.",url:"https://ai.google.dev/gemma",relevance:["dev","senior","ml"],tags:["open-source"],provider:"Google"},
      {name:"Alibaba Qwen 2.5 (72B/32B/7B)",desc:"Strong multilingual model. Excellent at math, coding, and Chinese.",url:"https://qwenlm.github.io/",relevance:["senior","ml"],tags:["open-source"],provider:"Alibaba"},
      {name:"DeepSeek V3",desc:"666B MoE model. Competitive with GPT-4 at fraction of training cost.",url:"https://www.deepseek.com/",relevance:["senior","ml"],tags:["open-source","moe"],provider:"DeepSeek"},
      {name:"DeepSeek R1",desc:"Open-source reasoning model. Competes with o1 on math and coding benchmarks.",url:"https://www.deepseek.com/",relevance:["all"],tags:["open-source","reasoning"],provider:"DeepSeek"},
      {name:"NVIDIA Nemotron",desc:"NVIDIA's open model family optimized for enterprise and synthetic data generation.",url:"https://www.nvidia.com/en-us/ai-data-science/generative-ai/nemotron/",relevance:["senior","ml","architect"],tags:["open-source"],provider:"NVIDIA"},
      {name:"Falcon 180B / 40B",desc:"TII's large open model. Trained on massive web datasets.",url:"https://falconllm.tii.ae/",relevance:["ml"],tags:["open-source"],provider:"TII"},
      {name:"Yi (01.AI) 34B/9B",desc:"Strong open model from Kai-Fu Lee's lab. Good multilingual performance.",url:"https://www.01.ai/",relevance:["ml"],tags:["open-source"],provider:"01.AI"},
      {name:"Stability AI StableLM",desc:"Small open models focused on efficient performance.",url:"https://stability.ai/",relevance:["ml"],tags:["open-source"],provider:"Stability AI"},
      {name:"Snowflake Arctic",desc:"Enterprise-focused MoE model by Snowflake. Optimized for SQL and coding.",url:"https://www.snowflake.com/en/data-cloud/arctic/",relevance:["senior","architect"],tags:["open-source","enterprise"],provider:"Snowflake"},
      {name:"Cohere Aya",desc:"Massively multilingual open model covering 101 languages.",url:"https://cohere.com/research/aya",relevance:["senior","ml"],tags:["open-source","multilingual"],provider:"Cohere"},
      {name:"Allen AI OLMo",desc:"Fully open model — open data, training code, weights, and evaluation.",url:"https://allenai.org/olmo",relevance:["ml"],tags:["open-source"],provider:"AI2"}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 3: Embeddings
     ═══════════════════════════════════════ */
  C.push({
    id:"embeddings", title:"Embeddings & Vector Representations", icon:"🔢",
    desc:"Models that convert text, images, and other data into dense vector representations for semantic search, clustering, and RAG.",
    items:[
      {name:"OpenAI text-embedding-3-large",desc:"OpenAI's best embedding model. 3072 dimensions. Supports dimension reduction.",url:"https://platform.openai.com/docs/guides/embeddings",relevance:["dev","senior","ml"],tags:["proprietary"],provider:"OpenAI"},
      {name:"OpenAI text-embedding-3-small",desc:"Efficient embedding model. 1536 dimensions. Good cost/quality trade-off.",url:"https://platform.openai.com/docs/guides/embeddings",relevance:["dev","senior"],tags:["proprietary"],provider:"OpenAI"},
      {name:"Cohere Embed v3",desc:"Strong multilingual embeddings. 1024 dims. Supports search, classification, clustering.",url:"https://cohere.com/embed",relevance:["senior","ml"],tags:["proprietary"],provider:"Cohere"},
      {name:"Voyage AI Embeddings",desc:"High-quality embeddings optimized for code and legal/financial domains.",url:"https://www.voyageai.com/",relevance:["senior","ml"],tags:["proprietary"],provider:"Voyage AI"},
      {name:"Google textembedding-gecko",desc:"Google's embedding model via Vertex AI. 768 dimensions.",url:"https://cloud.google.com/vertex-ai/docs/generative-ai/embeddings/get-text-embeddings",relevance:["senior","ml"],tags:["proprietary"],provider:"Google"},
      {name:"Sentence Transformers (all-MiniLM-L6-v2)",desc:"Most popular open-source embedding. Fast, 384 dims. Great for prototyping.",url:"https://www.sbert.net/",relevance:["dev","ml"],tags:["open-source"],provider:"UKP Lab"},
      {name:"Sentence Transformers (all-mpnet-base-v2)",desc:"Higher quality open embeddings. 768 dims. Better accuracy than MiniLM.",url:"https://www.sbert.net/",relevance:["dev","ml"],tags:["open-source"],provider:"UKP Lab"},
      {name:"BGE (BAAI General Embedding)",desc:"Beijing Academy of AI embeddings. Top open-source MTEB leaderboard performance.",url:"https://huggingface.co/BAAI/bge-large-en-v1.5",relevance:["senior","ml"],tags:["open-source"],provider:"BAAI"},
      {name:"Nomic Embed",desc:"Open-source embeddings with 8192 token context. Fully reproducible training.",url:"https://www.nomic.ai/",relevance:["senior","ml"],tags:["open-source"],provider:"Nomic AI"},
      {name:"Jina Embeddings v3",desc:"Multilingual embeddings supporting 8192 tokens. Excellent for long documents.",url:"https://jina.ai/embeddings/",relevance:["senior","ml"],tags:["open-source"],provider:"Jina AI"},
      {name:"Instructor Embeddings",desc:"Instruction-tuned embeddings. Customize behavior via task description prefix.",url:"https://instructor-embedding.github.io/",relevance:["ml"],tags:["open-source"],provider:"UKP Lab"},
      {name:"E5 (Embeddings from bi-directional Encoder)",desc:"Microsoft's embedding models. Strong zero-shot performance.",url:"https://huggingface.co/intfloat/e5-large-v2",relevance:["ml"],tags:["open-source"],provider:"Microsoft"},
      {name:"CLIP (Contrastive Language-Image Pre-training)",desc:"OpenAI's multimodal embeddings — joint text-image space. Foundation for image search.",url:"https://openai.com/research/clip",relevance:["senior","ml"],tags:["multimodal"],provider:"OpenAI"},
      {name:"SigLIP",desc:"Google's improved CLIP variant. Better efficiency and zero-shot performance.",url:"https://arxiv.org/abs/2303.15343",relevance:["ml"],tags:["multimodal"],provider:"Google"},
      {name:"ColBERT (Late Interaction)",desc:"Token-level embeddings with late interaction for high-quality retrieval and re-ranking.",url:"https://github.com/stanford-futuredata/ColBERT",relevance:["senior","ml"],tags:["open-source","retrieval"],provider:"Stanford"},
      {name:"MTEB Leaderboard",desc:"Massive Text Embedding Benchmark — track and compare embedding models.",url:"https://huggingface.co/spaces/mteb/leaderboard",relevance:["senior","ml"],tags:["benchmark"],provider:"Hugging Face"}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 4: Tokenization
     ═══════════════════════════════════════ */
  C.push({
    id:"tokenization", title:"Tokenization", icon:"✂️",
    desc:"How text is broken into tokens for LLM processing. Critical for understanding context windows, costs, and model behavior.",
    items:[
      {name:"BPE (Byte Pair Encoding)",desc:"Most common tokenization algorithm. Used by GPT models. Iteratively merges frequent byte pairs.",url:"https://huggingface.co/learn/nlp-course/chapter6/5",relevance:["dev","ml"],tags:["algorithm"]},
      {name:"tiktoken",desc:"OpenAI's fast BPE tokenizer. Used with GPT-3.5/4/o models. Python & JS libraries.",url:"https://github.com/openai/tiktoken",relevance:["dev","senior"],tags:["tool"],provider:"OpenAI"},
      {name:"SentencePiece",desc:"Language-independent tokenizer by Google. Supports BPE and Unigram. Used by LLaMA, T5.",url:"https://github.com/google/sentencepiece",relevance:["dev","ml"],tags:["tool"],provider:"Google"},
      {name:"WordPiece",desc:"Tokenization used by BERT models. Splits words into subword units.",url:"https://huggingface.co/learn/nlp-course/chapter6/6",relevance:["ml"],tags:["algorithm"]},
      {name:"Unigram Model",desc:"Probabilistic tokenization. Starts with large vocab and prunes. Used by SentencePiece.",url:"https://huggingface.co/learn/nlp-course/chapter6/7",relevance:["ml"],tags:["algorithm"]},
      {name:"Hugging Face Tokenizers",desc:"Fast tokenizer library in Rust. Supports BPE, WordPiece, Unigram. Blazing fast.",url:"https://huggingface.co/docs/tokenizers",relevance:["dev","ml"],tags:["tool"],provider:"Hugging Face"},
      {name:"Context Window Management",desc:"Understanding token limits (4K–2M) and strategies: truncation, summarization, sliding window.",url:"https://platform.openai.com/docs/guides/text-generation",relevance:["dev","senior"],tags:["concept"]},
      {name:"Token Counting & Cost Estimation",desc:"Tools and APIs for counting tokens before sending requests. Essential for budgeting.",url:"https://platform.openai.com/tokenizer",relevance:["dev","senior","lead","management"],tags:["concept"]}
    ]
  });

})();
