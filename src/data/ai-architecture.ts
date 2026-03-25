export interface AIModule {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  icon: string;
  examples?: string[];
  bestPractices?: string[];
  children?: AIModule[];
}

export const aiArchitecture: AIModule = {
  id: 'root',
  title: 'AI Agent System Architecture',
  shortDesc: 'The complete high-level view of a production AI Agent system.',
  fullDesc: 'A modern AI system is composed of multiple interacting layers, from the client gateway down to the GPU hardware. It involves orchestration for agent logic, model serving for inference, memory for context, and guardrails for safety. Click on any module below to dive deeper into its components.',
  icon: 'Network',
  examples: ['Kubernetes', 'AWS / GCP / Azure', 'Docker', 'Terraform'],
  bestPractices: [
    'Design for failure: assume LLM APIs will timeout or hallucinate.',
    'Decouple orchestration from model serving to scale them independently.',
    'Implement comprehensive observability (traces, spans) from day one.'
  ],
  children: [
    {
      id: 'client-gateway',
      title: 'Client & API Gateway',
      shortDesc: 'Handles incoming requests, authentication, and authorization.',
      fullDesc: 'The entry point for all client requests. It manages identity (OIDC, SAML), enforces access policies (OPA, RBAC), and routes traffic using protocols like REST, gRPC, GraphQL, or WebSockets. It ensures only authorized users and services can trigger agent workflows, often utilizing mTLS for server-to-system security.',
      icon: 'Shield',
      examples: ['Kong', 'Envoy', 'AWS API Gateway', 'Keycloak', 'Auth0', 'Open Policy Agent (OPA)'],
      bestPractices: [
        'Terminate SSL/TLS at the gateway.',
        'Implement strict rate limiting and cost-based quotas per user/tenant.',
        'Use semantic caching at the edge to reduce backend load.'
      ],
      children: [
        {
          id: 'api-gateway',
          title: 'API Gateway Pod',
          shortDesc: 'Routes and manages incoming API traffic.',
          fullDesc: 'Acts as the reverse proxy, handling rate limiting, SSL termination, and routing requests to the correct agent orchestration endpoints. Supports various protocols over TCP/HTTP(s) including REST, gRPC, SOAP, GraphQL, and WebSockets.',
          icon: 'Router',
          examples: ['Kong', 'Envoy', 'Nginx', 'AWS API Gateway'],
          bestPractices: ['Use WAF to block basic injection attacks before they hit the LLM.']
        },
        {
          id: 'oidc-auth',
          title: 'Authentication (OIDC / SAML / OAuth)',
          shortDesc: 'Verifies user identity and delegates access.',
          fullDesc: 'Handles user login and token generation (JWT, XML). OIDC/SAML verify identity, while OAuth delegates access (e.g., letting a 3rd party app access Google Drive without sharing passwords). Often includes MFA (TOTP, SMS, biometrics) before issuing tokens.',
          icon: 'Key',
          examples: ['Keycloak', 'Auth0', 'Okta', 'Google Identity', 'SSO Servers'],
          bestPractices: ['Keep token lifetimes short and use refresh tokens.']
        },
        {
          id: 'opa-authz',
          title: 'Authorization (OPA / RBAC)',
          shortDesc: 'Enforces fine-grained access policies.',
          fullDesc: 'Open Policy Agent (OPA) evaluates rules written in Rego to decide if an action is allowed. Works alongside Role-Based Access Control (RBAC) to define policies like "Users can only view records from their own department".',
          icon: 'Lock',
          examples: ['Open Policy Agent (OPA)', 'AWS IAM', 'Zanzibar', 'Rego Policies'],
          bestPractices: ['Pass user context to the RAG layer to enforce document-level permissions.']
        }
      ]
    },
    {
      id: 'orchestration',
      title: 'Orchestration Pod (The Brain)',
      shortDesc: 'Manages agent logic, reasoning, execution, and multi-agent coordination.',
      fullDesc: "The Orchestration layer is where the 'Agent' lives. It doesn't run the LLM itself, but it calls the LLM, decides what tools to use, plans tasks, and coordinates multiple agents (A2A). It is the control center of the AI system.",
      icon: 'BrainCircuit',
      examples: ['LangChain', 'LlamaIndex', 'CrewAI', 'Microsoft AutoGen', 'Semantic Kernel', 'Temporal', 'LangGraph'],
      bestPractices: [
        'Use declarative graphs (like LangGraph) for complex, cyclic agent loops.',
        'Keep system prompts version-controlled alongside code.',
        'Separate planning (reasoning) from execution (tool calling) for better reliability.'
      ],
      children: [
        {
          id: 'agent-instructions',
          title: 'Prompt Management / Versioning',
          shortDesc: 'Manages, versions, and deploys prompts and instructions.',
          fullDesc: "In modern AI systems, agent behavior is defined using prompts. This layer manages prompt versions, A/B testing, and deployment, treating prompts like code. It includes System Prompts, strict rules, few-shot examples, and Standard Operating Procedures (SOPs).",
          icon: 'FileText',
          examples: ['LangSmith Hub', 'PromptLayer', 'PechaKucha', 'System Prompts (.md)'],
          bestPractices: ['Treat prompts as code: version control them and run regression tests before deploying changes.']
        },
        {
          id: 'reasoning-block',
          title: 'Reasoning Block',
          shortDesc: 'Plans and decomposes complex tasks into manageable steps.',
          fullDesc: "Before taking action, an agent must reason about the user's request. This block breaks down the prompt into a sequence of steps, deciding the 'how' before executing the 'what'.",
          icon: 'Lightbulb',
          examples: ['LangChain', 'LlamaIndex', 'DSPy', 'Semantic Router'],
          bestPractices: ['Force the LLM to output its reasoning (scratchpad) before outputting the final JSON/action.'],
          children: [
            {
              id: 'model-routing',
              title: 'Model Routing / Selection',
              shortDesc: 'Dynamically routes requests to the best model.',
              fullDesc: 'Not every task needs GPT-4. This layer routes simple tasks to fast, cheap models (like Llama 3 8B) and complex reasoning tasks to frontier models, optimizing cost and latency.',
              icon: 'GitMerge',
              examples: ['LiteLLM', 'RouteLLM', 'Martian', 'Semantic Router'],
              bestPractices: ['Use semantic routing to cache common queries or route them to specialized small models.']
            },
            {
              id: 'planning-layer',
              title: 'Planning Layer',
              shortDesc: 'Creates a high-level plan (e.g., ReAct, Chain of Thought).',
              fullDesc: "Uses prompting techniques to outline how to achieve the user's goal. It forces the LLM to think step-by-step before acting, reducing hallucinations and errors.",
              icon: 'Map',
              examples: ['LangChain', 'LlamaIndex', 'DSPy', 'ReAct', 'Chain of Thought (CoT)', 'Tree of Thoughts (ToT)'],
              bestPractices: ['Use ReAct (Reason + Act) loops for tasks requiring external information gathering.']
            },
            {
              id: 'decomposition-layer',
              title: 'Decomposition Layer',
              shortDesc: 'Breaks the plan into atomic, executable tasks.',
              fullDesc: 'Takes the high-level plan and splits it into specific API calls, database queries, or sub-agent delegations. It turns abstract goals into concrete actions.',
              icon: 'ListTree',
              examples: ['Semantic Router', 'HuggingGPT', 'Task Graph Generation'],
              bestPractices: ['Validate decomposed tasks against a whitelist of allowed actions before executing.']
            }
          ]
        },
        {
          id: 'execution-block',
          title: 'Execution Block',
          shortDesc: 'Executes the planned steps using tools and short-term memory.',
          fullDesc: "This is where the agent interacts with the outside world by calling APIs, running code, or fetching data based on the reasoning block's plan.",
          icon: 'PlaySquare',
          examples: ['Model Context Protocol (MCP)', 'Mem0', 'Zep', 'LangGraph'],
          bestPractices: ['Implement strict timeouts and retries for all external tool calls.'],
          children: [
            {
              id: 'mcp-client',
              title: 'Tool Use / Function Calling (MCP)',
              shortDesc: 'Standardized tool access and function execution.',
              fullDesc: "The Model Context Protocol (MCP) or native function calling allows models to access data and tools. Instead of writing custom API integrations for every tool, the agent uses an MCP Client to connect to standard MCP Servers (like a GitHub MCP, Postgres MCP, or Slack MCP).",
              icon: 'Wrench',
              examples: ['Anthropic MCP', 'Smithery.ai', 'Cursor MCP', 'OpenAI Function Calling'],
              bestPractices: ['Use per-tool auth scopes to limit blast radius if an agent goes rogue.']
            },
            {
              id: 'short-term-memory',
              title: 'Short-term Memory',
              shortDesc: 'Maintains context for the current session or task.',
              fullDesc: 'Stores the recent conversation history, intermediate tool results, and scratchpad notes so the LLM has context for its next generation within the current workflow.',
              icon: 'MemoryStick',
              examples: ['Mem0', 'Zep', 'Redis', 'Conversation Buffer Window'],
              bestPractices: ['Summarize older messages dynamically to prevent exceeding the context window.']
            }
          ]
        },
        {
          id: 'agentic-orchestration',
          title: 'Agentic Orchestration (A2A) & Autonomous Agents',
          shortDesc: 'Coordinates multiple agents working together (A2A) and autonomous coding/task agents.',
          fullDesc: 'In complex systems, multiple specialized agents collaborate. This layer manages Agent-to-Agent (A2A) communication, state, workflows, and hosts autonomous agents capable of long-running, self-directed tasks (like software engineering or data analysis).',
          icon: 'Users',
          examples: ['CrewAI', 'AutoGen', 'OpenHands', 'SWE-agent', 'OpenInterpreter', 'RabbitMQ', 'Temporal'],
          bestPractices: ['Use a supervisor agent to route tasks to specialized worker agents rather than one monolithic agent.'],
          children: [
            {
              id: 'autonomous-agents',
              title: 'Autonomous / Coding Agents',
              shortDesc: 'Agents capable of self-directed, long-running tasks (e.g., SWE).',
              fullDesc: 'Advanced agents that operate in sandboxed environments (like Docker containers) to write code, browse the web, and execute terminal commands autonomously to solve complex goals.',
              icon: 'Bot',
              examples: ['OpenHands (OpenDevin)', 'SWE-agent', 'OpenInterpreter', 'Devin', 'AutoGPT'],
              bestPractices: ['Always run autonomous execution (like code generation/running) in strictly isolated, ephemeral sandboxes.']
            },
            {
              id: 'role-based-agents',
              title: 'Role-based Agents',
              shortDesc: 'Specialized agents (e.g., Coder, Reviewer, Researcher).',
              fullDesc: 'Assigns specific personas, system prompts, and toolsets to different agents to improve performance on specialized tasks. A "Coder" agent writes code, while a "Reviewer" agent checks it.',
              icon: 'UserCog',
              examples: ['CrewAI', 'Microsoft AutoGen', 'OpenAI Swarm', 'ChatDev'],
              bestPractices: ['Give agents narrow, specific tools rather than broad, generic ones.']
            },
            {
              id: 'message-bus',
              title: 'Message Bus / Mailboxes (A2A)',
              shortDesc: 'Enables Agent-to-Agent (A2A) communication.',
              fullDesc: 'A pub/sub system or queue that allows agents to send messages, hand off tasks, or ask questions to other agents asynchronously. Crucial for scalable A2A architectures.',
              icon: 'Mail',
              examples: ['RabbitMQ', 'Apache Kafka', 'NATS', 'Redis Streams', 'gRPC'],
              bestPractices: ['Use dead-letter queues for failed agent-to-agent messages.']
            },
            {
              id: 'durable-state',
              title: 'Durable Agent State & Sagas',
              shortDesc: 'Saves agent progress to survive crashes or timeouts.',
              fullDesc: "Uses databases to store the exact state of an agent's workflow (check-pointing). This allows it to pause for human input, retry after a failure, or execute long-running 'Saga' patterns across microservices.",
              icon: 'Save',
              examples: ['LangGraph Checkpointers', 'Temporal.io', 'AWS Step Functions', 'Inngest'],
              bestPractices: ['Checkpoint state after every external tool call to allow seamless resumption.']
            },
            {
              id: 'long-term-memory',
              title: 'Long-term Memory',
              shortDesc: 'Persistent memory across multiple sessions and days.',
              fullDesc: 'Unlike short-term memory (which clears after a session), long-term memory extracts facts, user preferences, and historical context, storing them persistently (often in a Vector DB or Graph DB) so the agent "remembers" you next week.',
              icon: 'Brain',
              examples: ['Mem0', 'Zep', 'MemGPT', 'Neo4j (Knowledge Graphs)'],
              bestPractices: ['Continuously run background jobs to consolidate and summarize long-term memory to prevent bloat.']
            }
          ]
        },
        {
          id: 'multi-modal',
          title: 'Multi-Modal Processing',
          shortDesc: 'Handles Vision, Audio, and Video inputs/outputs.',
          fullDesc: 'Agents are no longer just text. This layer handles the encoding, decoding, and routing of images, audio streams (like WebRTC for voice agents), and video frames to multi-modal models.',
          icon: 'Image',
          examples: ['OpenAI Realtime API', 'LiveKit', 'Pipecat', 'Whisper (ASR)'],
          bestPractices: ['For real-time voice agents, use WebRTC and stream audio chunks directly to the model to minimize latency.']
        }
      ]
    },
    {
      id: 'model-serving',
      title: 'Model Serving & Infrastructure',
      shortDesc: 'Hosts, routes, and runs the actual LLMs (Inference).',
      fullDesc: 'This layer takes a prompt, runs it through the neural network on GPUs, and returns tokens. Performance is measured in Throughput (tokens/sec) and Latency (time to first token). It handles the heavy lifting of AI computation.',
      icon: 'Server',
      examples: ['vLLM', 'Triton Inference Server', 'Ray Serve', 'NVIDIA NIM', 'LiteLLM', 'Ollama'],
      bestPractices: [
        'Use continuous batching (e.g., vLLM) to maximize GPU utilization.',
        'Implement KV-cache sharing across requests where applicable.'
      ],
      children: [
        {
          id: 'model-serving-pods',
          title: 'Serving / Inference Runtimes',
          shortDesc: 'Containers running the inference engines (vLLM, TGI, etc.).',
          fullDesc: 'Uses specialized inference engines to serve models efficiently. Employs software techniques like Dynamic Batching (max-wait 5-15ms) to drastically increase throughput (e.g., H100 ~5k TPS) compared to Real-time batch≈1 (H100 ~1.8k TPS), balancing efficiency with latency.',
          icon: 'Box',
          examples: ['vLLM', 'TGI', 'KServe', 'Ray Serve', 'OpenShift'],
          bestPractices: ['Set max-wait times for dynamic batching based on your latency SLA (e.g., 10ms for chat, 50ms for offline processing).']
        },
        {
          id: 'batch-prediction',
          title: 'Batch Prediction API',
          shortDesc: 'Asynchronous API for processing massive datasets offline.',
          fullDesc: 'For tasks that don\'t require real-time responses (like summarizing 10,000 documents overnight), the Batch Prediction API queues requests and processes them when GPU utilization is low, maximizing hardware efficiency.',
          icon: 'Layers',
          examples: ['Ray Data', 'Spark', 'vLLM Offline Batched Inference', 'AWS SageMaker Batch Transform'],
          bestPractices: ['Run batch predictions on spot instances or preemptible VMs to save up to 70% on compute costs.']
        },
        {
          id: 'model-router',
          title: 'Model Gateway / Router',
          shortDesc: 'Routes traffic to the appropriate model or provider.',
          fullDesc: 'Routes to local open-source models or external APIs. For large clusters, tools like NVIDIA Dynamo sit above, acting as a cluster-aware router/planner for KV-cache-aware routing and prefill/decode splits.',
          icon: 'Route',
          examples: ['LiteLLM', 'Portkey', 'Kong AI Gateway', 'NVIDIA Dynamo'],
          bestPractices: ['Implement fallback routing (e.g., try local Llama 3, fallback to GPT-4o on failure).']
        },
        {
          id: 'inference-opt',
          title: 'Inference Optimization',
          shortDesc: 'Speeds up generation using Quantization and Compilation.',
          fullDesc: 'Uses Precision & Quantization (FP16, FP8, INT8/4) to use fewer bits, making math faster and cheaper, boosting throughput and lowering latency. Can also run ONNX models via ONNX Runtime.',
          icon: 'Zap',
          examples: ['vLLM', 'TGI', 'TensorRT-LLM', 'ONNX Runtime', 'llama.cpp'],
          bestPractices: ['Use FP8 quantization for a near-lossless 2x throughput boost on Hopper (H100) GPUs.']
        },
        {
          id: 'gpu-node',
          title: 'GPU / MIGs Node',
          shortDesc: 'The physical hardware accelerating the math.',
          fullDesc: 'Physical GPUs accelerated by NVLink and NVSwitch for fast intra-node multi-GPU communication. GPUDirect lets NICs/DPUs (like BlueField) talk directly to GPU memory (RDMA/Storage). Slicing (MIG) partitions a GPU into smaller isolated "mini-GPUs". High memory bandwidth (like HBM3e) is crucial to sustain throughput.',
          icon: 'Cpu',
          examples: ['NVIDIA H100 / A100', 'CUDA + Drivers', 'NVLink / NVSwitch', 'GPUDirect RDMA', 'BlueField DPU', 'Kubernetes Device Plugin'],
          bestPractices: ['Use MIG (Multi-Instance GPU) only for small models or dev environments; large models need full GPUs.']
        },
        {
          id: 'model-registry',
          title: 'Model Repo / Registry',
          shortDesc: 'Stores model weights and versions.',
          fullDesc: 'A storage system where the actual billions of parameters (weights) are stored and pulled from when a serving pod starts up. Model size & architecture directly impact compute requirements.',
          icon: 'Database',
          examples: ['Hugging Face Hub', 'AWS S3', 'Google Cloud Storage', 'MLflow', 'NVIDIA Merlin (Recommenders)'],
          bestPractices: ['Cache model weights on the node\'s local NVMe storage to speed up pod startup times.']
        },
        {
          id: 'fine-tuning',
          title: 'Fine-tune / Adapters Service',
          shortDesc: 'Applies domain-specific training to base models.',
          fullDesc: "Services that manage LoRA (Low-Rank Adaptation) weights or full fine-tunes. Instead of loading a massive new model, inference engines can dynamically swap small adapter weights to change the model's expertise on the fly.",
          icon: 'Sliders',
          examples: ['LoRAX', 'Predibase', 'Hugging Face PEFT', 'Unsloth'],
          bestPractices: ['Use LoRA adapters served dynamically (e.g., via LoRAX) to serve hundreds of fine-tuned models on a single GPU.']
        }
      ]
    },
    {
      id: 'data-memory',
      title: 'Data & Memory (RAG)',
      shortDesc: 'Provides long-term knowledge and context to the agents.',
      fullDesc: 'Since LLMs have a fixed context window and frozen training data, they need external memory to access up-to-date or private information. This is the foundation of Retrieval-Augmented Generation (RAG).',
      icon: 'DatabaseZap',
      examples: ['Pinecone', 'Milvus', 'PostgreSQL (pgvector)', 'Redis', 'Unstructured.io', 'dbt'],
      bestPractices: [
        'Use hybrid search (Vector + BM25/Keyword) to improve retrieval accuracy.',
        'Implement re-ranking (e.g., Cohere ReRank) after initial retrieval.'
      ],
      children: [
        {
          id: 'vector-db',
          title: 'Vector DB (Semantic Retrieval)',
          shortDesc: 'Stores text embeddings for semantic search.',
          fullDesc: "Databases that store text as high-dimensional vectors. When an agent needs info, it embeds the user's query and finds the nearest vectors (most semantically similar text) in the database.",
          icon: 'Network',
          examples: ['Pinecone', 'Milvus', 'ChromaDB', 'Qdrant', 'Weaviate', 'pgvector'],
          bestPractices: ['Store metadata alongside vectors to allow pre-filtering (e.g., filter by date before vector search).']
        },
        {
          id: 'hybrid-search',
          title: 'Hybrid Search (Keyword + Vector)',
          shortDesc: 'Combines exact keyword matching with semantic meaning.',
          fullDesc: 'Vector search is bad at exact matches (like finding a specific ID or name). Hybrid search runs both a Vector Search (Dense) and a Keyword Search (Sparse/BM25) simultaneously, then merges the results for the best of both worlds.',
          icon: 'Search',
          examples: ['Pinecone Hybrid', 'Weaviate Hybrid', 'Elasticsearch', 'Qdrant'],
          bestPractices: ['Use Reciprocal Rank Fusion (RRF) to mathematically combine the scores from the keyword and vector searches.']
        },
        {
          id: 'rerankers',
          title: 'Embedding Retrieval / Rerankers',
          shortDesc: 'Re-scores retrieved documents for maximum relevance.',
          fullDesc: 'Vector DBs are fast but sometimes inaccurate. A Reranker is a smaller, highly accurate cross-encoder model that takes the top 50 results from the Vector DB and re-scores them, returning the absolute best top 5 to the LLM.',
          icon: 'SortAsc',
          examples: ['Cohere Rerank', 'BGE Reranker', 'Jina Reranker', 'Cross-Encoders'],
          bestPractices: ['Always use a reranker in production RAG; it is the easiest way to get a massive bump in retrieval accuracy.']
        },
        {
          id: 'context-assembly',
          title: 'RAG Context Assembly',
          shortDesc: 'Formats and injects retrieved data into the prompt.',
          fullDesc: 'Once the best documents are retrieved and reranked, this component formats them (e.g., into XML tags or JSON), handles citation mapping, and ensures the total token count fits within the LLM\'s context window before generation.',
          icon: 'FileSymlink',
          examples: ['LlamaIndex Node Postprocessors', 'LangChain Document Transformers'],
          bestPractices: ['Inject documents with clear XML tags (e.g., <document id="1">...</document>) to help the LLM cite its sources accurately.']
        },
        {
          id: 'embedding-generation',
          title: 'Embedding Generation',
          shortDesc: 'Converts text, images, or audio into vector embeddings.',
          fullDesc: 'The model that translates raw data into the mathematical vectors stored in the Vector DB. The choice of embedding model dictates the quality of your semantic search.',
          icon: 'Binary',
          examples: ['OpenAI text-embedding-3', 'Cohere Embed', 'Voyage AI', 'BGE-m3'],
          bestPractices: ['Choose an embedding model that supports the languages and domain (e.g., medical, legal) of your data.']
        },
        {
          id: 'feature-store',
          title: 'Feature Store (Structured)',
          shortDesc: 'Stores structured tabular data.',
          fullDesc: 'For structured data (user profiles, product catalogs, real-time metrics), agents query feature stores or traditional SQL databases instead of vector DBs.',
          icon: 'Table',
          examples: ['Feast', 'Hopsworks', 'PostgreSQL', 'Redis', 'Databricks'],
          bestPractices: ['Use Text-to-SQL agents to query structured data rather than trying to embed tabular data into a Vector DB.']
        },
        {
          id: 'data-pipeline',
          title: 'Data Pipeline & Domain Data',
          shortDesc: 'Ingests and processes raw data for the AI.',
          fullDesc: 'The ETL (Extract, Transform, Load) pipelines that chunk documents, generate embeddings, and keep the Vector DBs and Feature Stores up to date with the latest enterprise data.',
          icon: 'Workflow',
          examples: ['Unstructured.io', 'LlamaParse', 'Apache Airflow', 'dbt', 'Snowpipe'],
          bestPractices: ['Chunk size matters: experiment with semantic chunking rather than fixed-character chunking.']
        },
        {
          id: 'cache',
          title: 'Semantic Cache',
          shortDesc: 'Caches previous prompt/response pairs.',
          fullDesc: 'If a user asks a question that is semantically identical to a recently answered question, the cache returns the previous answer instantly, saving GPU compute, API costs, and time.',
          icon: 'HardDrive',
          examples: ['GPTCache', 'Redis', 'Varnish', 'Momento'],
          bestPractices: ['Set a high similarity threshold (e.g., 0.95) for semantic caching to avoid serving incorrect cached answers.']
        }
      ]
    },
    {
      id: 'guardrails',
      title: 'Guardrails & Safety',
      shortDesc: 'Ensures the AI behaves safely and follows policies.',
      fullDesc: 'A critical layer that intercepts inputs and outputs to prevent prompt injection, toxicity, PII leakage, and hallucinations. It acts as the immune system of the AI application.',
      icon: 'ShieldCheck',
      examples: ['NeMo Guardrails', 'Llama Guard', 'Guardrails AI', 'Lakera', 'Outlines'],
      bestPractices: [
        'Run output moderation asynchronously if latency is critical.',
        'Use deterministic Regex/YARA rules for PII, not just LLM-based checks.'
      ],
      children: [
        {
          id: 'input-filters',
          title: 'Input Filters (Pre-inference)',
          shortDesc: 'Checks the user prompt before it hits the LLM.',
          fullDesc: "Detects jailbreak attempts, prompt injections, or sensitive data (PII) in the user's input. It can block the request entirely or redact the sensitive information before the LLM sees it.",
          icon: 'Filter',
          examples: ['Llama Guard', 'NeMo Guardrails', 'Lakera Guard', 'Microsoft Azure AI Content Safety'],
          bestPractices: ['Redact PII at the edge before it ever reaches the orchestration or inference layers.']
        },
        {
          id: 'output-moderation',
          title: 'Output Moderation (Post-inference)',
          shortDesc: "Checks the LLM's response before showing the user.",
          fullDesc: "Ensures the model didn't generate toxic content, hallucinate facts (by cross-checking with retrieved sources), or leak secrets. If it fails, it can trigger an autorepair loop.",
          icon: 'Eye',
          examples: ['Outlines', 'Guardrails AI', 'Toxicity Classifiers', 'Self-Correction Loops'],
          bestPractices: ['Use structured generation (like Outlines or JSON Schema) to guarantee output formats, reducing parsing errors.']
        },
        {
          id: 'auto-repair',
          title: 'Auto-repair / Re-prompt',
          shortDesc: 'Automatically fixes LLM mistakes without user intervention.',
          fullDesc: 'If the Output Moderation layer detects a hallucination or a malformed JSON response, this component automatically sends the error back to the LLM (or a smaller corrector model) and asks it to fix its own mistake before returning the final answer to the user.',
          icon: 'Wrench',
          examples: ['Guardrails AI Reask', 'LangChain Fallbacks', 'Instructor (Retries)'],
          bestPractices: ['Limit auto-repair loops to a maximum of 2 or 3 retries to prevent infinite loops and massive latency spikes.']
        },
        {
          id: 'hitl',
          title: 'Human-in-the-Loop Queue',
          shortDesc: 'Pauses execution for human approval.',
          fullDesc: 'For high-stakes actions (like deleting a database, transferring money, or sending a mass email), the agent pauses its workflow and waits for a human operator to click "Approve" or "Reject".',
          icon: 'UserCheck',
          examples: ['LangGraph Interrupts', 'HumanSignal', 'Label Studio', 'Approval Queues'],
          bestPractices: ['Always require HITL for actions that mutate production state or spend money.']
        },
        {
          id: 'policy-rules',
          title: 'Policy Rules / Audit Logging / Allowlist',
          shortDesc: 'Maintains strict compliance and audit trails.',
          fullDesc: 'Records every prompt, response, and tool execution in an immutable audit log for compliance (SOC2, HIPAA). Enforces strict allowlists (e.g., "only allow queries about these 5 topics") and policy rules.',
          icon: 'ClipboardList',
          examples: ['AWS CloudTrail', 'Datadog Audit Logs', 'Opa Policies'],
          bestPractices: ['Hash or redact PII before writing to the audit log to maintain compliance.']
        }
      ]
    },
    {
      id: 'eval-quality',
      title: 'Evaluation & Quality',
      shortDesc: 'Measures how well the AI system is performing.',
      fullDesc: "You can't improve what you can't measure. This layer tracks the quality of responses both offline (during development) and online (in production) to prevent regressions.",
      icon: 'BarChart',
      examples: ['LangSmith', 'Ragas', 'DeepEval', 'TruLens', 'Phoenix (Arize)'],
      bestPractices: [
        'Use LLM-as-a-judge for scalable offline evaluations.',
        'Evaluate RAG separately: measure Retrieval (context relevance) and Generation (faithfulness) independently.'
      ],
      children: [
        {
          id: 'golden-sets',
          title: 'Golden Sets & Datasets Registry (Offline)',
          shortDesc: 'A curated list of perfect Q&A pairs for testing.',
          fullDesc: "Used to run regression tests. If you change the system prompt or swap the underlying LLM, you run the new system against the golden set to ensure accuracy didn't drop.",
          icon: 'Trophy',
          examples: ['Ragas', 'TruLens', 'DeepEval', 'LangSmith Evals', 'Arize AI'],
          bestPractices: ['Continuously add edge cases and failed production queries to your golden dataset.']
        },
        {
          id: 'test-time-metrics',
          title: 'Test-time Metrics (Offline)',
          shortDesc: 'Scores the model against the golden datasets.',
          fullDesc: 'Calculates specific metrics like Context Precision, Context Recall, Faithfulness, and Answer Relevance during CI/CD pipelines before a new prompt or model is deployed to production.',
          icon: 'Activity',
          examples: ['Ragas Metrics', 'DeepEval Metrics', 'BLEU/ROUGE (Legacy)'],
          bestPractices: ['Do not rely on traditional NLP metrics like BLEU/ROUGE; use LLM-assisted evaluation for semantic accuracy.']
        },
        {
          id: 'regression-dashboards',
          title: 'Regression Dashboards (Offline)',
          shortDesc: 'Visualizes evaluation results over time.',
          fullDesc: 'Provides a UI for AI engineers to compare Version A of a prompt vs Version B, highlighting exactly which test cases regressed and which improved.',
          icon: 'LineChart',
          examples: ['LangSmith', 'Weights & Biases', 'MLflow Evaluate'],
          bestPractices: ['Block CI/CD deployments automatically if the regression dashboard shows a drop in Faithfulness > 5%.']
        },
        {
          id: 'ab-canary',
          title: 'Guarded A/B & Canary Rollouts (Online)',
          shortDesc: 'Safely tests new models in production.',
          fullDesc: 'Routes a small percentage (e.g., 5%) of live user traffic to a new model or prompt version (Canary). If the new version triggers more guardrail violations or gets worse user feedback, the rollout is automatically halted.',
          icon: 'SplitSquareHorizontal',
          examples: ['LaunchDarkly', 'Istio', 'Flagger', 'Statsig'],
          bestPractices: ['Monitor latency and error rates during canary rollouts, not just LLM quality metrics.']
        },
        {
          id: 'user-feedback',
          title: 'User Feedback Capture (Online)',
          shortDesc: 'Collects thumbs up/down from real users.',
          fullDesc: 'Implicit (click-through rate, session length) and explicit (thumbs up/down, written feedback) feedback is captured to monitor production quality and fine-tune future models.',
          icon: 'ThumbsUp',
          examples: ['In-app Feedback UI', 'Telemetry Events', 'LangSmith Feedback API'],
          bestPractices: ['Make providing feedback frictionless (e.g., one-click thumbs up/down) to increase response rates.']
        }
      ]
    },
    {
      id: 'infrastructure',
      title: 'Infrastructure & Observability',
      shortDesc: 'Underlying hosting, scaling, and monitoring.',
      fullDesc: 'The foundational layer that scales the application up and down based on traffic, and provides deep visibility into every LLM call and agent step.',
      icon: 'LayoutDashboard',
      examples: ['Kubernetes', 'KEDA', 'Datadog', 'Prometheus', 'Grafana', 'OpenTelemetry'],
      bestPractices: [
        'Propagate a single `trace_id` from the API Gateway all the way down to the LLM inference logs.',
        'Scale inference pods based on queue length or KV-cache utilization, not just CPU.'
      ],
      children: [
        {
          id: 'k8s-deployment-stack',
          title: 'K8s Deployment Stack',
          shortDesc: 'The end-to-end hierarchy from Client to Physical GPU.',
          fullDesc: 'A complete view of how a request travels from the client, through Kubernetes networking and autoscaling, down to the model serving pods, and finally to the physical GPU hardware and drivers.',
          icon: 'Layers',
          examples: ['Ingress', 'HPA/KEDA', 'NVIDIA Dynamo', 'vLLM/Triton', 'CUDA/NVLink'],
          bestPractices: ['Use node selectors and taints to ensure GPU pods only schedule on expensive GPU nodes.']
        },
        {
          id: 'capacity-planning',
          title: 'Capacity Planning & GPU Sizing',
          shortDesc: 'Calculates required GPUs based on token throughput and utilization.',
          fullDesc: 'Uses token-throughput formulas factoring in daily volume (chats/IVR), tokens per reply, prompt overhead, peak multipliers, and active hours. Crucially includes a Utilization factor (U≈0.70-0.85) because systems never run at 100% sustained SM busy. GPU Throughput (T_gpu) depends heavily on latency mode: Real-time (batch≈1) vs Dynamic batching (max-wait 5-15ms).',
          icon: 'Calculator',
          examples: ['Tokens-Throughput Formula', 'Utilization Factor (U)', 'Peak Multiplier (P)', 'Dynamic Batching TPS'],
          bestPractices: ['Always factor in a Peak Multiplier (P) since traffic is rarely uniform throughout the day.']
        },
        {
          id: 'scaling',
          title: 'Scaling (KEDA / HPA)',
          shortDesc: 'Auto-scales pods based on queue length or metrics.',
          fullDesc: 'Kubernetes Event-driven Autoscaling (KEDA) and Horizontal Pod Autoscalers (HPA) ensure that if 1,000 users suddenly request AI generations, the system spins up more Model Serving Pods to handle the load.',
          icon: 'Maximize',
          examples: ['Kubernetes HPA', 'KEDA', 'Ray Serve', 'Knative'],
          bestPractices: ['Scale to zero for dev/staging environments to save massive GPU costs.']
        },
        {
          id: 'observability',
          title: 'Observability & Prompt Ops',
          shortDesc: 'Logs everything to debug complex agent workflows.',
          fullDesc: 'Distributed tracing to see exactly what prompts, tool inputs, and results were passed at each step. These optional services wire to OTel collectors to consume trace/span metadata, providing prompt/eval ops that regular APMs do not.',
          icon: 'Activity',
          examples: ['Langfuse', 'LangSmith', 'Helicone', 'Traceloop', 'Weights & Biases (Weave)', 'HoneyHive', 'Humanloop', 'PromptLayer', 'Promptfoo', 'OTel Collectors'],
          bestPractices: ['Log token usage and cost per span to identify expensive agent loops.']
        }
      ]
    }
  ]
};
