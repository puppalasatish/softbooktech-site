/* AI Complete Reference — Orchestration Frameworks, Agent Frameworks, Prompt Engineering, Protocols
   Loaded by AI_Complete_Reference_2026.html */
(function(){
  window.AI_REF = window.AI_REF || { categories: [] };
  var C = window.AI_REF.categories;

  /* ═══════════════════════════════════════
     CATEGORY 8: Orchestration Frameworks
     ═══════════════════════════════════════ */
  C.push({
    id:"orchestration", title:"Orchestration Frameworks", icon:"🔗",
    desc:"Libraries and frameworks for building LLM-powered applications — chaining prompts, managing context, integrating tools, and building pipelines.",
    items:[
      {name:"LangChain",desc:"Most popular LLM framework. Chains, agents, tools, memory, RAG support. Python & JS.",url:"https://python.langchain.com/",relevance:["dev","senior","ml"],tags:["framework"],provider:"LangChain"},
      {name:"LangGraph",desc:"Framework for building stateful, multi-actor LLM applications as graphs. Cyclic workflows.",url:"https://langchain-ai.github.io/langgraph/",relevance:["dev","senior","ml","architect"],tags:["framework"],provider:"LangChain"},
      {name:"LangFlow",desc:"Visual UI for building LangChain flows. Drag-and-drop pipeline builder.",url:"https://www.langflow.org/",relevance:["dev","senior","product"],tags:["low-code"],provider:"LangFlow"},
      {name:"LlamaIndex",desc:"Data framework for LLM apps. Strongest for RAG, indexing, and knowledge retrieval.",url:"https://docs.llamaindex.ai/",relevance:["dev","senior","ml"],tags:["framework"],provider:"LlamaIndex"},
      {name:"Semantic Kernel",desc:"Microsoft's AI orchestration SDK. .NET, Python, Java. Deep Azure/OpenAI integration.",url:"https://learn.microsoft.com/en-us/semantic-kernel/",relevance:["dev","senior","architect"],tags:["framework"],provider:"Microsoft"},
      {name:"Haystack",desc:"End-to-end NLP/LLM framework by deepset. Pipeline-based. Strong for search and QA.",url:"https://haystack.deepset.ai/",relevance:["dev","senior"],tags:["framework"],provider:"deepset"},
      {name:"Spring AI",desc:"Spring ecosystem AI framework for Java developers. Native Spring Boot integration.",url:"https://spring.io/projects/spring-ai",relevance:["dev","senior"],tags:["framework","java"],provider:"VMware/Spring"},
      {name:"Vercel AI SDK",desc:"TypeScript SDK for building AI apps. Streaming, React hooks, edge runtime support.",url:"https://sdk.vercel.ai/",relevance:["dev","senior"],tags:["framework","typescript"],provider:"Vercel"},
      {name:"DSPy",desc:"Programmatic prompt optimization framework from Stanford. Compile prompts, not write them.",url:"https://dspy-docs.vercel.app/",relevance:["senior","ml"],tags:["framework","research"],provider:"Stanford"},
      {name:"Instructor",desc:"Structured output extraction from LLMs using Pydantic models. Simple, reliable.",url:"https://python.useinstructor.com/",relevance:["dev","senior"],tags:["library"],provider:"Community"},
      {name:"Pydantic",desc:"Data validation library using Python type annotations. Foundation for structured LLM outputs.",url:"https://docs.pydantic.dev/",relevance:["dev","senior"],tags:["library"],provider:"Pydantic"},
      {name:"Pydantic AI",desc:"Agent framework by Pydantic team. Type-safe, model-agnostic, production-ready agents.",url:"https://ai.pydantic.dev/",relevance:["dev","senior"],tags:["framework"],provider:"Pydantic"},
      {name:"Logfire",desc:"Observability platform by Pydantic team. OpenTelemetry-based tracing for AI apps.",url:"https://pydantic.dev/logfire",relevance:["dev","senior","lead"],tags:["observability"],provider:"Pydantic"},
      {name:"Guidance (Microsoft)",desc:"Constrained generation library. Control LLM output structure with templates.",url:"https://github.com/guidance-ai/guidance",relevance:["senior","ml"],tags:["library"],provider:"Microsoft"},
      {name:"LMQL",desc:"Query language for LLMs. SQL-like syntax for constrained generation.",url:"https://lmql.ai/",relevance:["senior","ml"],tags:["language"],provider:"ETH Zurich"},
      {name:"Outlines",desc:"Structured text generation. Guarantee valid JSON, regex patterns, or grammar from LLMs.",url:"https://outlines-dev.github.io/outlines/",relevance:["senior","ml"],tags:["library"],provider:"Community"},
      {name:"Mirascope",desc:"Pythonic LLM toolkit built on Pydantic. Clean API for calls, tools, RAG.",url:"https://mirascope.io/",relevance:["dev","senior"],tags:["library"],provider:"Mirascope"},
      {name:"Marvin",desc:"Lightweight AI toolkit for structured data extraction. Built on Pydantic.",url:"https://www.askmarvin.ai/",relevance:["dev"],tags:["library"],provider:"Prefect"}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 9: AI Agent Frameworks
     ═══════════════════════════════════════ */
  C.push({
    id:"agents", title:"AI Agent Frameworks", icon:"🤖",
    desc:"Tools and frameworks for building autonomous AI agents — reasoning, planning, tool use, and multi-agent collaboration.",
    items:[
      {name:"LangGraph Agents",desc:"Build agents as state machines with cycles. Most production-ready agent framework.",url:"https://langchain-ai.github.io/langgraph/",relevance:["dev","senior","architect"],tags:["framework"],provider:"LangChain"},
      {name:"CrewAI",desc:"Multi-agent framework with role-based agents. Define crews with goals, tools, backstories.",url:"https://www.crewai.com/",relevance:["dev","senior"],tags:["multi-agent"],provider:"CrewAI"},
      {name:"AutoGen (Microsoft)",desc:"Multi-agent conversation framework. Agents collaborate and debate to solve tasks.",url:"https://microsoft.github.io/autogen/",relevance:["senior","ml","architect"],tags:["multi-agent"],provider:"Microsoft"},
      {name:"AutoGen Studio",desc:"Visual UI for building AutoGen multi-agent systems. No-code agent prototyping.",url:"https://microsoft.github.io/autogen/",relevance:["dev","product"],tags:["low-code"],provider:"Microsoft"},
      {name:"OpenAI Assistants API",desc:"OpenAI's agent API with built-in retrieval, code interpreter, and function calling.",url:"https://platform.openai.com/docs/assistants/overview",relevance:["dev","senior"],tags:["api"],provider:"OpenAI"},
      {name:"Anthropic Tool Use",desc:"Claude's function calling and tool use capabilities. JSON schema-based tools.",url:"https://docs.anthropic.com/en/docs/build-with-claude/tool-use",relevance:["dev","senior"],tags:["api"],provider:"Anthropic"},
      {name:"OpenAI Swarm",desc:"Experimental lightweight multi-agent framework. Simple handoff patterns between agents.",url:"https://github.com/openai/swarm",relevance:["senior","ml"],tags:["experimental"],provider:"OpenAI"},
      {name:"Phidata",desc:"Full-stack agent framework — memory, knowledge, tools, reasoning. Production-focused.",url:"https://www.phidata.com/",relevance:["dev","senior"],tags:["framework"],provider:"Phidata"},
      {name:"LlamaIndex Agents",desc:"Agent workflows with LlamaIndex. Tool-use, RAG agents, sub-question agents.",url:"https://docs.llamaindex.ai/en/stable/module_guides/deploying/agents/",relevance:["dev","senior"],tags:["framework"],provider:"LlamaIndex"},
      {name:"BabyAGI",desc:"Pioneering task-driven autonomous agent. Creates, prioritizes, and executes tasks in a loop.",url:"https://github.com/yoheinakajima/babyagi",relevance:["senior","ml"],tags:["research"],provider:"Community"},
      {name:"MetaGPT",desc:"Multi-agent framework simulating a software company. PM, architect, engineer, QA roles.",url:"https://github.com/geekan/MetaGPT",relevance:["senior","ml"],tags:["multi-agent"],provider:"Community"},
      {name:"ChatDev",desc:"Virtual software company with agent roles for software development collaboration.",url:"https://github.com/OpenBMB/ChatDev",relevance:["senior"],tags:["multi-agent"],provider:"OpenBMB"},
      {name:"TaskWeaver (Microsoft)",desc:"Code-first agent framework. Translates tasks to code, executes, and verifies.",url:"https://github.com/microsoft/TaskWeaver",relevance:["senior","ml"],tags:["framework"],provider:"Microsoft"},
      {name:"Agency Swarm",desc:"Framework for creating collaborative AI agent agencies with specialized roles.",url:"https://github.com/VRSEN/agency-swarm",relevance:["senior"],tags:["multi-agent"],provider:"Community"},
      {name:"Smolagents (Hugging Face)",desc:"Lightweight agent library by Hugging Face. Code agents that write and execute Python.",url:"https://huggingface.co/docs/smolagents/",relevance:["dev","senior"],tags:["framework"],provider:"Hugging Face"},
      {name:"ReAct Pattern",desc:"Reasoning + Acting paradigm. Agent thinks (reason), acts (tool use), observes results, repeats.",url:"https://arxiv.org/abs/2210.03629",relevance:["dev","senior"],tags:["pattern"]},
      {name:"Function Calling",desc:"LLM generates structured tool calls. Core capability enabling agents. OpenAI, Anthropic, Google all support.",url:"https://platform.openai.com/docs/guides/function-calling",relevance:["dev","senior"],tags:["capability"]}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 10: Prompt Engineering
     ═══════════════════════════════════════ */
  C.push({
    id:"prompting", title:"Prompt Engineering", icon:"✍️",
    desc:"Techniques for crafting effective prompts that maximize LLM output quality. The most accessible AI skill for all roles.",
    items:[
      {name:"Zero-Shot Prompting",desc:"Ask the model directly without examples. Works well for simple tasks with capable models.",url:"https://www.promptingguide.ai/techniques/zeroshot",relevance:["all"],tags:["basic"]},
      {name:"Few-Shot Prompting",desc:"Provide examples in the prompt to guide the model's output format and behavior.",url:"https://www.promptingguide.ai/techniques/fewshot",relevance:["all"],tags:["basic"]},
      {name:"Chain-of-Thought (CoT)",desc:"'Let's think step by step' — forces model to show reasoning. Dramatically improves accuracy.",url:"https://arxiv.org/abs/2201.11903",relevance:["all"],tags:["essential"]},
      {name:"Tree-of-Thought (ToT)",desc:"Explore multiple reasoning paths, evaluate each, select best. Improves complex problem-solving.",url:"https://arxiv.org/abs/2305.10601",relevance:["senior","ml"],tags:["advanced"]},
      {name:"ReAct Prompting",desc:"Combine reasoning traces with action steps. Foundation of tool-using agents.",url:"https://arxiv.org/abs/2210.03629",relevance:["dev","senior"],tags:["agent"]},
      {name:"Self-Consistency",desc:"Generate multiple reasoning paths, take majority vote. More reliable than single CoT.",url:"https://arxiv.org/abs/2203.11171",relevance:["senior","ml"],tags:["advanced"]},
      {name:"System Prompts",desc:"Set model behavior, persona, constraints, output format. The foundation of all LLM applications.",url:"https://platform.openai.com/docs/guides/text-generation",relevance:["all"],tags:["essential"]},
      {name:"Structured Output (JSON Mode)",desc:"Force LLM to output valid JSON or follow a schema. Critical for programmatic use.",url:"https://platform.openai.com/docs/guides/structured-outputs",relevance:["dev","senior"],tags:["essential"]},
      {name:"Prompt Templates",desc:"Reusable prompt patterns with variable placeholders. Standardize across applications.",url:"https://python.langchain.com/docs/concepts/prompt_templates/",relevance:["dev","senior"],tags:["practice"]},
      {name:"Prompt Chaining",desc:"Break complex tasks into sequential prompts. Output of one becomes input to next.",url:"https://www.promptingguide.ai/techniques/prompt_chaining",relevance:["dev","senior"],tags:["technique"]},
      {name:"Least-to-Most Prompting",desc:"Decompose complex problem into sub-problems, solve sequentially from simplest to hardest.",url:"https://arxiv.org/abs/2205.10625",relevance:["senior","ml"],tags:["advanced"]},
      {name:"Generated Knowledge Prompting",desc:"Ask model to generate relevant knowledge first, then use it to answer the actual question.",url:"https://arxiv.org/abs/2110.08387",relevance:["senior"],tags:["advanced"]},
      {name:"Meta-Prompting",desc:"Use an LLM to optimize/generate prompts. Automate prompt engineering itself.",url:"https://arxiv.org/abs/2401.12954",relevance:["senior","ml"],tags:["advanced"]},
      {name:"Constitutional AI Prompting",desc:"Embed ethical principles directly in prompts. Self-critique and revision based on rules.",url:"https://arxiv.org/abs/2212.08073",relevance:["senior","lead","management"],tags:["safety"]},
      {name:"Prompt Injection Awareness",desc:"Understanding how prompts can be manipulated. Critical for building secure AI apps.",url:"https://owasp.org/www-project-top-10-for-large-language-model-applications/",relevance:["all"],tags:["security"]},
      {name:"OpenAI Prompt Engineering Guide",desc:"Official best practices from OpenAI for writing effective prompts.",url:"https://platform.openai.com/docs/guides/prompt-engineering",relevance:["all"],tags:["guide"],provider:"OpenAI"},
      {name:"Anthropic Prompt Engineering",desc:"Claude-specific prompting guide. Clear writing, XML tags, thinking patterns.",url:"https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering/overview",relevance:["all"],tags:["guide"],provider:"Anthropic"},
      {name:"Prompting Guide (DAIR.AI)",desc:"Community-maintained comprehensive prompt engineering resource. All techniques cataloged.",url:"https://www.promptingguide.ai/",relevance:["all"],tags:["guide"]}
    ]
  });

  /* ═══════════════════════════════════════
     CATEGORY 11: Protocols & Standards
     ═══════════════════════════════════════ */
  C.push({
    id:"protocols", title:"AI Protocols & Standards", icon:"📡",
    desc:"Emerging protocols and standards for AI interoperability — enabling tools, agents, and models to communicate seamlessly.",
    items:[
      {name:"MCP (Model Context Protocol)",desc:"Anthropic's open protocol for connecting LLMs to external tools and data sources. Rapidly becoming industry standard.",url:"https://modelcontextprotocol.io/",relevance:["dev","senior","architect"],tags:["protocol"],provider:"Anthropic"},
      {name:"A2A (Agent-to-Agent Protocol)",desc:"Google's open protocol for AI agents to discover, communicate, and collaborate with each other.",url:"https://github.com/google/A2A",relevance:["senior","architect"],tags:["protocol"],provider:"Google"},
      {name:"OpenAPI / Function Calling",desc:"Standard for defining API schemas. Foundation for LLM tool use and function calling.",url:"https://www.openapis.org/",relevance:["dev","senior"],tags:["standard"]},
      {name:"LCEL (LangChain Expression Language)",desc:"Declarative syntax for composing LangChain chains. Pipe operator for building pipelines.",url:"https://python.langchain.com/docs/concepts/lcel/",relevance:["dev","senior"],tags:["standard"],provider:"LangChain"},
      {name:"OpenAI API Standard",desc:"De facto standard for LLM APIs. Many providers offer OpenAI-compatible endpoints.",url:"https://platform.openai.com/docs/api-reference",relevance:["dev","senior"],tags:["standard"],provider:"OpenAI"},
      {name:"GGUF Format",desc:"Standard file format for quantized language models. Used by llama.cpp, Ollama, LM Studio.",url:"https://github.com/ggerganov/ggml/blob/master/docs/gguf.md",relevance:["dev","senior","ml"],tags:["format"]},
      {name:"SafeTensors",desc:"Safe, fast tensor serialization format by Hugging Face. Prevents code execution attacks.",url:"https://huggingface.co/docs/safetensors/",relevance:["dev","ml"],tags:["format"],provider:"Hugging Face"},
      {name:"ONNX (Open Neural Network Exchange)",desc:"Open format for representing ML models. Interoperability between frameworks.",url:"https://onnx.ai/",relevance:["dev","senior","architect"],tags:["standard"]},
      {name:"AI Model Cards",desc:"Documentation standard for ML models. Describe capabilities, limitations, biases, intended use.",url:"https://modelcards.withgoogle.com/about",relevance:["all"],tags:["standard","governance"],provider:"Google"}
    ]
  });

})();
