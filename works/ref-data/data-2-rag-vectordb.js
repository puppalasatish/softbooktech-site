/* AI Complete Reference — RAG, Chunking, Vector Databases
   Loaded by AI_Complete_Reference_2026.html */
(function(){
  window.AI_REF = window.AI_REF || { categories: [] };
  var C = window.AI_REF.categories;

  /* ═══════════════════════════════════════
     CATEGORY 5: Vector Databases
     ═══════════════════════════════════════ */
  C.push({
    id:"vectordb", title:"Vector Databases", icon:"🗄️",
    desc:"Specialized databases for storing and querying high-dimensional vector embeddings. Essential infrastructure for RAG, semantic search, and recommendation systems.",
    items:[
      {name:"Pinecone",desc:"Fully managed vector database. Serverless option available. Simple API, strong enterprise adoption.",url:"https://www.pinecone.io/",relevance:["dev","senior","architect"],tags:["managed","cloud"],provider:"Pinecone"},
      {name:"Weaviate",desc:"Open-source vector DB with built-in vectorization modules. GraphQL API. Hybrid search.",url:"https://weaviate.io/",relevance:["dev","senior","architect"],tags:["open-source","hybrid"],provider:"Weaviate"},
      {name:"Milvus",desc:"High-performance open-source vector DB. Distributed architecture. Billion-scale vectors.",url:"https://milvus.io/",relevance:["senior","architect","ml"],tags:["open-source","distributed"],provider:"Zilliz"},
      {name:"Zilliz Cloud",desc:"Managed Milvus service. Enterprise features, auto-scaling, compliance.",url:"https://zilliz.com/",relevance:["architect","management"],tags:["managed"],provider:"Zilliz"},
      {name:"Qdrant",desc:"Rust-based vector DB. Fast filtering, payload storage, gRPC + REST APIs.",url:"https://qdrant.tech/",relevance:["dev","senior","architect"],tags:["open-source"],provider:"Qdrant"},
      {name:"Chroma",desc:"Developer-friendly embedding database. Great for prototyping. In-memory or persistent.",url:"https://www.trychroma.com/",relevance:["dev","senior"],tags:["open-source","lightweight"],provider:"Chroma"},
      {name:"pgvector",desc:"PostgreSQL extension for vector similarity search. Use your existing Postgres infrastructure.",url:"https://github.com/pgvector/pgvector",relevance:["dev","senior","architect"],tags:["open-source","extension"],provider:"Community"},
      {name:"Redis Vector Search",desc:"Vector search built into Redis Stack. Fast, familiar Redis API.",url:"https://redis.io/docs/stack/search/reference/vectors/",relevance:["dev","senior"],tags:["extension"],provider:"Redis"},
      {name:"Elasticsearch (dense vectors)",desc:"Dense vector search in Elasticsearch 8+. Combine with traditional search capabilities.",url:"https://www.elastic.co/guide/en/elasticsearch/reference/current/dense-vector.html",relevance:["senior","architect"],tags:["extension"],provider:"Elastic"},
      {name:"FAISS",desc:"Facebook AI Similarity Search. Library (not DB) for efficient vector search. Research standard.",url:"https://github.com/facebookresearch/faiss",relevance:["dev","ml"],tags:["library","open-source"],provider:"Meta"},
      {name:"LanceDB",desc:"Serverless vector DB built on Lance format. No server to manage. Great for embedded use.",url:"https://lancedb.com/",relevance:["dev","senior"],tags:["open-source","serverless"],provider:"LanceDB"},
      {name:"Vespa",desc:"Full-featured search engine with vector, text, and structured search. By Yahoo.",url:"https://vespa.ai/",relevance:["senior","architect"],tags:["open-source","full-featured"],provider:"Yahoo/Vespa"},
      {name:"Neo4j Vector Search",desc:"Vector search in graph database. Combine knowledge graphs with semantic search.",url:"https://neo4j.com/docs/cypher-manual/current/indexes-for-vector-search/",relevance:["senior","architect"],tags:["extension","graph"],provider:"Neo4j"},
      {name:"Supabase Vector",desc:"pgvector on Supabase. Postgres + vector search with real-time subscriptions.",url:"https://supabase.com/vector",relevance:["dev","senior"],tags:["managed"],provider:"Supabase"},
      {name:"SingleStore",desc:"Unified database with vector, JSON, time-series. Strong for analytics + AI.",url:"https://www.singlestore.com/",relevance:["architect"],tags:["managed","unified"],provider:"SingleStore"},
      {name:"MongoDB Atlas Vector Search",desc:"Vector search integrated into MongoDB Atlas. Familiar MongoDB query language.",url:"https://www.mongodb.com/atlas/search/vector-search",relevance:["dev","senior"],tags:["managed","extension"],provider:"MongoDB"},
      {name:"HNSW (Hierarchical Navigable Small World)",desc:"Graph-based indexing algorithm. Fast approximate nearest neighbor search. Used by most vector DBs.",url:"https://arxiv.org/abs/1603.09320",relevance:["senior","ml","architect"],tags:["algorithm"]},
      {name:"IVF (Inverted File Index)",desc:"Partition-based indexing. Clusters vectors, searches nearest clusters. Used by FAISS.",url:"https://github.com/facebookresearch/faiss/wiki/Faiss-indexes",relevance:["ml","architect"],tags:["algorithm"]},
      {name:"Hybrid Search (Vector + Keyword)",desc:"Combining dense vector search with sparse keyword search (BM25) for best results.",url:"https://weaviate.io/blog/hybrid-search-explained",relevance:["dev","senior","architect"],tags:["technique"]}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 6: RAG Systems
     ═══════════════════════════════════════ */
  C.push({
    id:"rag", title:"Retrieval-Augmented Generation (RAG)", icon:"📚",
    desc:"Architecture pattern that enhances LLM outputs with external knowledge retrieval. The most common pattern for building knowledge-powered AI applications.",
    items:[
      {name:"Naive RAG",desc:"Basic retrieve-then-generate pipeline. Embed query → search vector DB → pass chunks to LLM.",url:"https://arxiv.org/abs/2312.10997",relevance:["all"],tags:["pattern"]},
      {name:"Advanced RAG",desc:"Improved pipeline with pre-retrieval (query expansion), retrieval optimization, and post-retrieval (re-ranking).",url:"https://arxiv.org/abs/2312.10997",relevance:["dev","senior","ml"],tags:["pattern"]},
      {name:"Modular RAG",desc:"Decomposed RAG with interchangeable components. Customize each stage independently.",url:"https://arxiv.org/abs/2312.10997",relevance:["senior","architect"],tags:["pattern"]},
      {name:"Graph RAG",desc:"RAG using knowledge graphs instead of (or alongside) vector search. Better for relationship queries.",url:"https://microsoft.github.io/graphrag/",relevance:["senior","architect","ml"],tags:["pattern"],provider:"Microsoft"},
      {name:"Agentic RAG",desc:"RAG with agent loops — query refinement, multi-step retrieval, tool use. Self-correcting.",url:"https://docs.llamaindex.ai/en/stable/",relevance:["senior","architect","ml"],tags:["pattern"]},
      {name:"Self-RAG",desc:"Model decides when to retrieve, evaluates its own responses, and self-corrects. Research pattern.",url:"https://arxiv.org/abs/2310.11511",relevance:["ml"],tags:["research"]},
      {name:"CRAG (Corrective RAG)",desc:"Evaluates retrieval quality and falls back to web search if documents are irrelevant.",url:"https://arxiv.org/abs/2401.15884",relevance:["senior","ml"],tags:["pattern"]},
      {name:"Multi-Modal RAG",desc:"RAG over images, tables, charts alongside text. Uses vision models for understanding.",url:"https://docs.llamaindex.ai/en/stable/",relevance:["senior","ml"],tags:["pattern"]},
      {name:"Parent Document Retriever",desc:"Retrieve small chunks but return parent (larger) context to LLM. Better context quality.",url:"https://python.langchain.com/docs/how_to/parent_document_retriever/",relevance:["dev","senior"],tags:["technique"]},
      {name:"HyDE (Hypothetical Document Embeddings)",desc:"Generate hypothetical answer, embed it, search for similar real documents. Improves retrieval.",url:"https://arxiv.org/abs/2212.10496",relevance:["senior","ml"],tags:["technique"]},
      {name:"Multi-Query Retrieval",desc:"Generate multiple query variations, retrieve for each, merge results. Broader coverage.",url:"https://python.langchain.com/docs/how_to/MultiQueryRetriever/",relevance:["dev","senior"],tags:["technique"]},
      {name:"Step-Back Prompting",desc:"Ask a more abstract/general question first, then use that context for specific retrieval.",url:"https://arxiv.org/abs/2310.06117",relevance:["senior","ml"],tags:["technique"]},
      {name:"Re-Ranking (Cross-Encoders)",desc:"Score relevance of retrieved documents with cross-encoder model. Much more accurate than bi-encoder alone.",url:"https://www.sbert.net/examples/applications/cross-encoder/README.html",relevance:["senior","ml"],tags:["technique"]},
      {name:"Cohere Rerank",desc:"Production re-ranking API. Simple to integrate, significant quality improvement.",url:"https://cohere.com/rerank",relevance:["dev","senior"],tags:["api"],provider:"Cohere"},
      {name:"ColBERT Reranking",desc:"Token-level late interaction for efficient and accurate re-ranking at scale.",url:"https://github.com/stanford-futuredata/ColBERT",relevance:["ml"],tags:["technique"],provider:"Stanford"},
      {name:"Fusion Retrieval (RAG Fusion)",desc:"Generate sub-questions, retrieve for each, use Reciprocal Rank Fusion to merge results.",url:"https://arxiv.org/abs/2402.03367",relevance:["senior","ml"],tags:["technique"]},
      {name:"Contextual Compression",desc:"Compress retrieved documents to only include relevant portions before sending to LLM.",url:"https://python.langchain.com/docs/how_to/contextual_compression/",relevance:["senior"],tags:["technique"]}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 7: Chunking Strategies
     ═══════════════════════════════════════ */
  C.push({
    id:"chunking", title:"Chunking Strategies", icon:"🧩",
    desc:"Methods for splitting documents into optimal pieces for embedding and retrieval. Chunking quality directly impacts RAG performance.",
    items:[
      {name:"Fixed-Size Chunking",desc:"Split by character/token count with overlap. Simple, fast, but may break semantic units.",url:"https://python.langchain.com/docs/how_to/character_text_splitter/",relevance:["dev","senior"],tags:["basic"]},
      {name:"Recursive Character Splitting",desc:"LangChain's default. Recursively splits by separators (\\n\\n → \\n → space → char). Respects structure.",url:"https://python.langchain.com/docs/how_to/recursive_text_splitter/",relevance:["dev","senior"],tags:["recommended"]},
      {name:"Semantic Chunking",desc:"Split by semantic similarity between sentences. Groups related content together. Higher quality.",url:"https://python.langchain.com/docs/how_to/semantic-chunker/",relevance:["senior","ml"],tags:["advanced"]},
      {name:"Sentence-Based Chunking",desc:"Split on sentence boundaries using NLP sentence detection. Preserves complete thoughts.",url:"https://www.nltk.org/",relevance:["dev","senior"],tags:["basic"]},
      {name:"Token-Based Chunking",desc:"Split by exact token count (using tiktoken or similar). Precise context window management.",url:"https://github.com/openai/tiktoken",relevance:["dev","senior"],tags:["basic"]},
      {name:"Document Structure-Based",desc:"Split using document structure — headers, sections, paragraphs, tables. Best for structured docs.",url:"https://python.langchain.com/docs/how_to/markdown_header_metadata/",relevance:["dev","senior"],tags:["advanced"]},
      {name:"Agentic Chunking",desc:"Use LLM to decide chunk boundaries. Highest quality but slowest and most expensive.",url:"https://docs.llamaindex.ai/en/stable/",relevance:["senior","ml"],tags:["advanced"]},
      {name:"Parent-Child Chunking",desc:"Small chunks for retrieval accuracy, linked to larger parent chunks for complete context.",url:"https://python.langchain.com/docs/how_to/parent_document_retriever/",relevance:["senior"],tags:["advanced"]},
      {name:"Sliding Window",desc:"Overlapping chunks that slide across the document. Ensures no content is lost at boundaries.",url:"https://python.langchain.com/docs/how_to/character_text_splitter/",relevance:["dev"],tags:["basic"]},
      {name:"Context-Aware Chunking",desc:"Include metadata (title, headers, position) with each chunk for better retrieval context.",url:"https://unstructured.io/",relevance:["senior"],tags:["advanced"]},
      {name:"Code Chunking",desc:"Language-aware splitting of source code by functions, classes, methods. Preserves logic units.",url:"https://python.langchain.com/docs/how_to/code_splitter/",relevance:["dev","senior"],tags:["specialized"]},
      {name:"Table-Aware Chunking",desc:"Detect and preserve tables during chunking. Essential for documents with tabular data.",url:"https://unstructured.io/",relevance:["senior","ml"],tags:["specialized"]},
      {name:"Unstructured.io",desc:"Universal document parser — PDF, DOCX, HTML, images. Auto-partitioning with chunking.",url:"https://unstructured.io/",relevance:["dev","senior"],tags:["tool"],provider:"Unstructured"},
      {name:"LangChain Text Splitters",desc:"Comprehensive splitting toolkit — character, recursive, token, markdown, code, HTML splitters.",url:"https://python.langchain.com/docs/how_to/#text-splitters",relevance:["dev","senior"],tags:["tool"],provider:"LangChain"},
      {name:"LlamaIndex Node Parsers",desc:"LlamaIndex's chunking system — sentence, token, semantic, hierarchical parsers.",url:"https://docs.llamaindex.ai/en/stable/module_guides/loading/node_parsers/",relevance:["dev","senior"],tags:["tool"],provider:"LlamaIndex"}
    ]
  });

})();
