import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { aiArchitecture, AIModule } from './data/ai-architecture';
import ArchitectureDiagram from './components/ArchitectureDiagram';

// Helper to render dynamic icons
const IconComponent = ({ name, className }: { name: string; className?: string }) => {
  const Icon = (Icons as any)[name] || Icons.HelpCircle;
  return <Icon className={className} />;
};

// Recursive Tree Node Component
const TreeNode = ({ 
  module, 
  depth = 0, 
  currentModuleId, 
  path, 
  onNavigate 
}: { 
  key?: string;
  module: AIModule; 
  depth?: number;
  currentModuleId: string;
  path: AIModule[];
  onNavigate: (module: AIModule) => void;
}) => {
  const isSelected = currentModuleId === module.id;
  const isExpanded = path.some(p => p.id === module.id);
  const hasChildren = module.children && module.children.length > 0;

  return (
    <div className="flex flex-col">
      <button
        onClick={() => onNavigate(module)}
        className={`flex items-center gap-2 py-1.5 px-2 rounded-md text-sm text-left transition-colors ${
          isSelected
            ? 'bg-emerald-100 text-emerald-900 font-medium'
            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
        }`}
        style={{ paddingLeft: `${depth * 1 + 0.5}rem` }}
      >
        {hasChildren ? (
          <Icons.ChevronRight
            className={`w-3.5 h-3.5 shrink-0 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
          />
        ) : (
          <div className="w-3.5 h-3.5 shrink-0" />
        )}
        <IconComponent name={module.icon} className={`w-4 h-4 shrink-0 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
        <span className="truncate">{module.title}</span>
      </button>
      
      {hasChildren && isExpanded && (
        <div className="flex flex-col">
          {module.children!.map((child) => (
            <TreeNode 
              key={child.id} 
              module={child} 
              depth={depth + 1} 
              currentModuleId={currentModuleId}
              path={path}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const techDescriptions: Record<string, string> = {
  // API Gateway
  'NGINX': 'API Gateway: NGINX/Envoy, OIDC, OPA, WAF',
  'Envoy': 'API Gateway: NGINX/Envoy, OIDC, OPA, WAF',
  'Kong': 'API Gateway: NGINX/Envoy, OIDC, OPA, WAF',
  'OIDC': 'API Gateway: NGINX/Envoy, OIDC, OPA, WAF',
  'OPA': 'API Gateway: NGINX/Envoy, OIDC, OPA, WAF',
  
  // Orchestration
  'LangChain': 'Orchestration (general): LangChain/LlamaIndex/Semantic Kernel. Agentic add-ons: Agents (LangChain/CrewAI/AutoGen)',
  'LlamaIndex': 'Orchestration (general): LangChain/LlamaIndex/Semantic Kernel',
  'Semantic Kernel': 'Orchestration (general): LangChain/LlamaIndex/Semantic Kernel',
  
  // Agentic Add-ons & Autonomous Agents
  'CrewAI': 'Agentic add-ons: Multi-agent framework for role-playing agents.',
  'AutoGen': 'Agentic add-ons: Microsoft framework for multi-agent conversation.',
  'OpenHands': 'Autonomous coding agent (formerly OpenDevin) that runs in a secure sandbox.',
  'SWE-agent': 'Autonomous agent designed specifically to solve GitHub issues.',
  'OpenInterpreter': 'Local, open-source code interpreter that lets LLMs run code on your computer.',
  'Devin': 'Commercial autonomous AI software engineer.',
  'AutoGPT': 'Experimental open-source attempt to make GPT-4 fully autonomous.',
  'Swarm': 'OpenAI experimental framework for lightweight multi-agent orchestration.',
  'ChatDev': 'Multi-agent framework simulating a virtual software company.',
  'MCP': 'MCP Server: thin Python/Node services exposing tools; per-tool auth scopes (you can use function-calling JSON schema if you own the tools and want fast setup)',
  'Redis': 'Agentic add-ons: MCP client, Redis (short memory)',
  
  // Eval/Guardrails
  'Guardrails AI': 'Eval/Guardrails: Guardrails AI + (TruLens or Ragas)',
  'TruLens': 'Eval/Guardrails: Guardrails AI + (TruLens or Ragas)',
  'Ragas': 'Eval/Guardrails: Guardrails AI + (TruLens or Ragas)',
  
  // Serving
  'vLLM': 'Serving: vLLM or Triton; TensorRT-LLM for INT8; autoscale w/ KEDA',
  'Triton': 'Serving: vLLM or Triton; TensorRT-LLM for INT8; autoscale w/ KEDA',
  'TensorRT-LLM': 'Serving: vLLM or Triton; TensorRT-LLM for INT8; autoscale w/ KEDA',
  'KEDA': 'Serving: vLLM or Triton; TensorRT-LLM for INT8; autoscale w/ KEDA',
  
  // Vector DB
  'Pinecone': 'Vector DB: Pinecone/Milvus/Weaviate (prod) or FAISS (local)',
  'Milvus': 'Vector DB: Pinecone/Milvus/Weaviate (prod) or FAISS (local)',
  'Weaviate': 'Vector DB: Pinecone/Milvus/Weaviate (prod) or FAISS (local)',
  'FAISS': 'Vector DB: Pinecone/Milvus/Weaviate (prod) or FAISS (local)',
  
  // Feature Store
  'Feast': 'Feature Store: Feast/Tecton',
  'Tecton': 'Feature Store: Feast/Tecton',
  
  // Registry & Lineage
  'MLflow': 'Registry: MLflow or W&B; artifacts in S3/GCS. Lineage: MLflow/W&B for model/embedding index provenance.',
  'Weights & Biases': 'Registry: MLflow or W&B; artifacts in S3/GCS. Lineage: MLflow/W&B for model/embedding index provenance.',
  'W&B': 'Registry: MLflow or W&B; artifacts in S3/GCS. Lineage: MLflow/W&B for model/embedding index provenance.',
  
  // Pipelines
  'Airflow': 'Pipelines: Airflow/Prefect + dbt/Spark. Lineage: use OpenLineage in Airflow/Prefect/dbt for your Data Pipeline & Domain Data',
  'Prefect': 'Pipelines: Airflow/Prefect + dbt/Spark. Lineage: use OpenLineage in Airflow/Prefect/dbt for your Data Pipeline & Domain Data',
  'dbt': 'Pipelines: Airflow/Prefect + dbt/Spark. Lineage: use OpenLineage in Airflow/Prefect/dbt for your Data Pipeline & Domain Data',
  'Spark': 'Pipelines: Airflow/Prefect + dbt/Spark',
  
  // Observability
  'OpenTelemetry': 'OpenTelemetry everywhere (API Gateway, Orchestration, MCP servers, Serving, Guardrails). Propagate a trace_id in headers; surface it in logs.',
  'OTel': 'OpenTelemetry everywhere (API Gateway, Orchestration, MCP servers, Serving, Guardrails). Propagate a trace_id in headers; surface it in logs.',
  'Jaeger': 'Jaeger/Tempo for request tracing; Prometheus/Grafana for metrics.',
  'Tempo': 'Jaeger/Tempo for request tracing; Prometheus/Grafana for metrics.',
  'Prometheus': 'Jaeger/Tempo for request tracing; Prometheus/Grafana for metrics.',
  'Grafana': 'Jaeger/Tempo for request tracing; Prometheus/Grafana for metrics.',
  'Langfuse': 'Langfuse (or LangSmith) to capture LLM-specific spans and prompt versions; store the trace_id inside the run so you can jump between infra traces and LLM runs.',
  'LangSmith': 'Langfuse (or LangSmith) to capture LLM-specific spans and prompt versions; store the trace_id inside the run so you can jump between infra traces and LLM runs.',
  'OpenLineage': 'Lineage: use OpenLineage in Airflow/Prefect/dbt for your Data Pipeline & Domain Data; and MLflow/W&B for model/embedding index provenance.',
  
  // Adapters
  'PEFT': 'Adapters (PEFT/LoRA/QLoRA) change how you fine-tune; quantization (INT8/4, GPTQ/AWQ, FP8) changes how you store/execute.',
  'LoRA': 'Adapters (PEFT/LoRA/QLoRA) change how you fine-tune; quantization (INT8/4, GPTQ/AWQ, FP8) changes how you store/execute.',
  'QLoRA': 'Adapters (PEFT/LoRA/QLoRA) change how you fine-tune; quantization (INT8/4, GPTQ/AWQ, FP8) changes how you store/execute.',
};

const getTechDescription = (tech: string) => {
  for (const [key, value] of Object.entries(techDescriptions)) {
    if (tech.toLowerCase().includes(key.toLowerCase())) {
      return value;
    }
  }
  return `A technology commonly used in the ${tech} ecosystem.`;
};

export default function App() {
  const [path, setPath] = useState<AIModule[]>([aiArchitecture]);
  const [viewMode, setViewMode] = useState<'explorer' | 'diagram'>('explorer');

  const currentModule = path[path.length - 1];

  const handleNavigate = (module: AIModule) => {
    // Find the path to this module from root
    const findPath = (current: AIModule, targetId: string, currentPath: AIModule[]): AIModule[] | null => {
      if (current.id === targetId) return [...currentPath, current];
      if (current.children) {
        for (const child of current.children) {
          const found = findPath(child, targetId, [...currentPath, current]);
          if (found) return found;
        }
      }
      return null;
    };

    const newPath = findPath(aiArchitecture, module.id, []);
    if (newPath) {
      setPath(newPath);
    }
  };

  const handleBreadcrumbClick = (index: number) => {
    setPath(path.slice(0, index + 1));
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-emerald-200 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20 shrink-0">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-emerald-500 p-2 rounded-lg shadow-sm">
              <Icons.Cpu className="w-5 h-5 text-white" />
            </div>
            <h1 className="font-bold text-xl tracking-tight text-slate-800">MyAI</h1>
          </div>
          
          {/* View Toggle */}
          <div className="flex items-center bg-slate-100 p-1 rounded-lg border border-slate-200">
            <button 
              onClick={() => setViewMode('explorer')} 
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'explorer' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Icons.LayoutGrid className="w-4 h-4" />
              <span className="hidden sm:inline">Explorer</span>
            </button>
            <button 
              onClick={() => setViewMode('diagram')} 
              className={`flex items-center gap-2 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${viewMode === 'diagram' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              <Icons.Map className="w-4 h-4" />
              <span className="hidden sm:inline">Big Picture</span>
            </button>
          </div>
        </div>
      </header>

      {viewMode === 'explorer' ? (
        <div className="flex-1 max-w-[1400px] w-full mx-auto flex flex-col lg:flex-row">
          {/* Sidebar Tree View */}
        <aside className="hidden lg:flex flex-col w-72 shrink-0 border-r border-slate-200 bg-slate-50/50 p-4 lg:sticky lg:top-[73px] lg:h-[calc(100vh-73px)] lg:overflow-y-auto z-10">
          <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 px-2">System Map</h3>
          <div className="flex flex-col gap-1">
            <TreeNode 
              module={aiArchitecture} 
              currentModuleId={currentModule.id}
              path={path}
              onNavigate={handleNavigate}
            />
          </div>
        </aside>

        {/* Main Content Area */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
          {/* Breadcrumbs */}
          <nav className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
            {path.map((module, index) => {
              const isLast = index === path.length - 1;
              return (
                <div key={module.id} className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleBreadcrumbClick(index)}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      isLast
                        ? 'bg-emerald-100 text-emerald-800 shadow-sm border border-emerald-200'
                        : 'text-slate-600 hover:bg-slate-200 hover:text-slate-900 border border-transparent'
                    }`}
                  >
                    <IconComponent name={module.icon} className="w-4 h-4" />
                    {module.title}
                  </button>
                  {!isLast && <Icons.ChevronRight className="w-4 h-4 text-slate-300" />}
                </div>
              );
            })}
          </nav>

          {/* Current Module Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={currentModule.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="space-y-8 max-w-5xl"
            >
              {/* Hero Section for Current Module */}
              <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200 relative">
                <div className="absolute inset-0 overflow-hidden rounded-2xl pointer-events-none">
                  <div className="absolute top-0 right-0 p-8 opacity-5">
                    <IconComponent name={currentModule.icon} className="w-64 h-64" />
                  </div>
                </div>
                
                <div className="relative z-10">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="bg-emerald-100 p-4 rounded-xl shrink-0 shadow-sm border border-emerald-200">
                      <IconComponent name={currentModule.icon} className="w-8 h-8 text-emerald-600" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-bold text-slate-900 mb-2">{currentModule.title}</h2>
                      <p className="text-lg text-slate-600 leading-relaxed">
                        {currentModule.fullDesc}
                      </p>
                      
                      {currentModule.id === 'model-serving' && (
                        <div className="mt-8 bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-inner">
                          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <Icons.BookOpen className="w-5 h-5 text-emerald-600" />
                            Key Inference Concepts & Metrics
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {[
                              { term: 'Token', desc: 'The smallest text unit (like a word piece) models read/write; throughput is measured in tokens per second.' },
                              { term: 'Throughput', desc: 'How many tokens per second a GPU (or cluster) can generate; limited by model size, precision, memory, and batching.' },
                              { term: 'Latency', desc: 'How long it takes to see the first token + the speed of streaming tokens; affected by batching, precision, and model complexity.' },
                              { term: 'Batching', desc: 'Software technique that groups multiple user requests into one GPU job; increases throughput and efficiency but can raise per-user latency.' },
                              { term: 'Slicing (MIG)', desc: 'Hardware partitioning of one GPU into smaller isolated "mini-GPUs" (up to 7 per GPU); good for multi-tenant small jobs, not large models.' },
                              { term: 'Model size & architecture', desc: 'Bigger models use more compute per token → higher accuracy but lower throughput and higher latency.' },
                              { term: 'Memory bandwidth', desc: 'The "data highway" inside the GPU; if narrow, GPU cores sit idle; higher bandwidth (like HBM3e in H200) sustains higher throughput.' },
                              { term: 'Precision & quantization', desc: 'Using fewer bits (FP16, FP8, INT8/4) makes math faster and cheaper, boosting throughput and lowering latency, but can slightly reduce model quality.' },
                            ].map((item, i) => (
                              <div key={i} className="flex flex-col bg-white p-4 rounded-lg border border-slate-100 shadow-sm">
                                <span className="font-bold text-slate-900 mb-1">{item.term}</span>
                                <span className="text-sm text-slate-600 leading-relaxed">{item.desc}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {currentModule.id === 'capacity-planning' && (
                        <div className="mt-8 bg-slate-900 text-slate-50 p-6 rounded-xl border border-slate-800 shadow-xl overflow-x-auto">
                          <h3 className="text-lg font-bold text-white mb-6">One-shot GPU sizing formula (tokens-throughput)</h3>
                          
                          <div className="flex items-center justify-center text-xl md:text-2xl font-serif mb-8 py-6 bg-slate-950 rounded-lg border border-slate-800">
                            <div className="flex items-center">
                              <span className="font-bold mr-4 font-sans">GPUs =</span>
                              <span className="text-5xl font-light mr-2 text-slate-500">⌈</span>
                              <div className="flex flex-col items-center justify-center mx-2">
                                <div className="border-b border-slate-400 pb-2 mb-2 px-4 text-center tracking-wider">
                                  B &middot; P &middot; F &middot; (C<sub>d</sub> &middot; R<sub>c</sub> &middot; O<sub>c</sub> + I<sub>d</sub> &middot; R<sub>i</sub> &middot; O<sub>i</sub>)
                                </div>
                                <div className="px-4 text-center tracking-wider">
                                  H &middot; 3600 &middot; T<sub>gpu</sub> &middot; <span className="text-red-400 font-bold">U</span>
                                </div>
                              </div>
                              <span className="text-5xl font-light ml-2 text-slate-500">⌉</span>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3 text-sm text-slate-300 font-mono">
                            <div><strong className="text-white font-serif text-base">C<sub>d</sub></strong> = chats per day</div>
                            <div><strong className="text-white font-serif text-base">I<sub>d</sub></strong> = IVR calls per day</div>
                            <div><strong className="text-white font-serif text-base">R<sub>c</sub></strong> = model replies (LLM turns) per chat</div>
                            <div><strong className="text-white font-serif text-base">R<sub>i</sub></strong> = model replies per IVR call</div>
                            <div><strong className="text-white font-serif text-base">O<sub>c</sub></strong> = output tokens per chat reply (avg)</div>
                            <div><strong className="text-white font-serif text-base">O<sub>i</sub></strong> = output tokens per IVR reply (avg)</div>
                            <div><strong className="text-white font-serif text-base">F</strong> = input/prompt overhead factor (e.g., 1.30 = +30%)</div>
                            <div><strong className="text-white font-serif text-base">H</strong> = active hours per day carrying load (e.g., 16)</div>
                            <div><strong className="text-white font-serif text-base">P</strong> = peak multiplier vs average (e.g., 2.5 or 3.5)</div>
                            <div><strong className="text-white font-serif text-base">T<sub>gpu</sub></strong> = model throughput per GPU in tokens/sec</div>
                            <div><strong className="text-white font-serif text-base">B</strong> = buffer for real-world overhead (e.g., 1.2 = +20%)</div>
                            <div><strong className="text-red-400 font-serif text-base">U</strong> = Utilization factor (e.g., 0.70-0.85)</div>
                            <div className="col-span-1 md:col-span-2 mt-4 pt-4 border-t border-slate-800">
                              <strong className="text-slate-400 font-serif text-lg">⌈ &middot; ⌉</strong> = round up to whole GPUs
                            </div>
                          </div>
                        </div>
                      )}

                      {currentModule.id === 'k8s-deployment-stack' && (
                        <div className="mt-8 bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-inner font-mono text-sm overflow-x-auto">
                          <h3 className="text-lg font-bold text-slate-800 mb-6 font-sans flex items-center gap-2">
                            <Icons.Network className="w-5 h-5 text-emerald-600" />
                            Deployment Architecture Hierarchy
                          </h3>
                          <div className="flex flex-col text-slate-700 whitespace-nowrap">
                            <div className="font-bold text-slate-900 mb-1">Clients</div>
                            <div className="flex">
                              <div className="w-6 border-l-2 border-b-2 border-slate-300 rounded-bl-lg mr-2 mb-3"></div>
                              <div className="py-1">K8s Service / Ingress / LB</div>
                            </div>
                            <div className="flex">
                              <div className="w-6 border-l-2 border-b-2 border-slate-300 rounded-bl-lg mr-2 mb-8"></div>
                              <div className="py-1 flex flex-col">
                                <div>Autoscaling Layer (cluster services)</div>
                                <div className="flex mt-1">
                                  <div className="w-4 border-l-2 border-b-2 border-slate-300 rounded-bl-lg mr-2 mb-2"></div>
                                  <div className="text-slate-500">HPA (CPU/Memory/Custom metrics)</div>
                                </div>
                                <div className="flex">
                                  <div className="w-4 border-l-2 border-b-2 border-slate-300 rounded-bl-lg mr-2 mb-2"></div>
                                  <div className="flex flex-col">
                                    <div className="text-slate-500">KEDA Operator + ScaledObject/ScaledJob (event/queue/Prometheus)</div>
                                    <div className="text-emerald-600 font-semibold mt-1 flex items-center gap-1">
                                      <Icons.ArrowRight className="w-3 h-3" /> targets: vLLM/Triton/TGI Deployments
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex">
                              <div className="w-6 border-l-2 border-b-2 border-slate-300 rounded-bl-lg mr-2 mb-3"></div>
                              <div className="py-1"><span className="text-slate-400">(Optional)</span> NVIDIA Dynamo <span className="text-slate-400">← cluster-aware routing & planning</span></div>
                            </div>
                            <div className="flex">
                              <div className="w-6 border-l-2 border-b-2 border-slate-300 rounded-bl-lg mr-2 mb-4"></div>
                              <div className="py-1 flex flex-col">
                                <div>Many Pods (each runs one server):</div>
                                <div className="flex gap-3 mt-1 text-emerald-700 font-semibold">
                                  <span>• Triton</span>
                                  <span>• TGI</span>
                                  <span>• vLLM</span>
                                  <span>• ONNX Runtime</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex">
                              <div className="w-6 border-l-2 border-slate-300 mr-2"></div>
                              <div className="py-1 flex flex-col w-full">
                                <div className="font-bold text-slate-900 mb-1">GPU Nodes:</div>
                                <div className="flex mt-1">
                                  <div className="w-4 border-l-2 border-b-2 border-slate-300 rounded-bl-lg mr-2 mb-2"></div>
                                  <div className="text-slate-600">NVIDIA Device Plugin <span className="text-slate-400">(exposes GPUs/MIG to K8s)</span></div>
                                </div>
                                <div className="flex">
                                  <div className="w-4 border-l-2 border-b-2 border-slate-300 rounded-bl-lg mr-2 mb-2"></div>
                                  <div className="text-slate-600">CUDA + Drivers</div>
                                </div>
                                <div className="flex">
                                  <div className="w-4 border-l-2 border-b-2 border-slate-300 rounded-bl-lg mr-2 mb-2"></div>
                                  <div className="text-slate-600">NVLink + NVSwitch <span className="text-slate-400">(fast intra-node multi-GPU)</span></div>
                                </div>
                                <div className="flex">
                                  <div className="w-4 border-l-2 border-b-2 border-slate-300 rounded-bl-lg mr-2 mb-2"></div>
                                  <div className="text-slate-600">GPUDirect RDMA/Storage <span className="text-slate-400">(fast I/O)</span></div>
                                </div>
                                <div className="flex">
                                  <div className="w-4 border-l-2 border-b-2 border-slate-300 rounded-bl-lg mr-2 mb-2"></div>
                                  <div className="text-slate-600"><span className="text-slate-400">(Optional)</span> DPU/BlueField <span className="text-slate-400">(network/storage offload)</span></div>
                                </div>
                                <div className="flex">
                                  <div className="w-4 border-l-2 border-b-2 border-slate-300 rounded-bl-lg mr-2 mb-2"></div>
                                  <div className="text-slate-600 font-bold">Physical GPUs</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      )}

                      {currentModule.id === 'model-serving-pods' && (
                        <div className="mt-8 bg-slate-50 p-6 rounded-xl border border-slate-200 shadow-inner">
                          <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                            <Icons.Server className="w-5 h-5 text-emerald-600" />
                            Serving / Inference Runtimes
                          </h3>
                          <div className="space-y-4">
                            {[
                              { name: 'vLLM', purpose: 'Optimized runtime for LLM inference (continuous batching, paged attention).', why: 'Best for high-throughput LLM serving; enterprise mid-term runtime.' },
                              { name: 'TGI (Text Generation Inference)', purpose: 'Hugging Face’s serving runtime for LLMs.', why: 'Enterprise-scale, integrates with KServe, monitoring hooks.' },
                              { name: 'Seldon / KServe', purpose: 'Kubernetes-native inference orchestration (REST/gRPC endpoints, autoscaling).', why: 'Good for mixed workloads (traditional ML + LLM). Best practice: KServe often preferred in enterprises since it’s upstream K8s-native.' },
                              { name: 'OpenShift', purpose: 'Kubernetes distribution with enterprise RBAC, GPU scheduling, GitOps.', why: 'The platform substrate; not itself a serving runtime.' },
                              { name: 'Ray Serve', purpose: 'Distributed serving for ML/LLMs with Ray ecosystem.', why: 'Useful if you already run distributed training/inference with Ray.' },
                            ].map((runtime, i) => (
                              <div key={i} className="bg-white p-4 rounded-lg border border-slate-200 shadow-sm">
                                <h4 className="font-bold text-slate-900 text-lg mb-2 text-emerald-700">{runtime.name}</h4>
                                <div className="grid grid-cols-1 md:grid-cols-12 gap-2 text-sm">
                                  <div className="md:col-span-2 font-semibold text-slate-500">Purpose:</div>
                                  <div className="md:col-span-10 text-slate-700">{runtime.purpose}</div>
                                  <div className="md:col-span-2 font-semibold text-slate-500">Why:</div>
                                  <div className="md:col-span-10 text-slate-700">{runtime.why}</div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Examples (if leaf node) */}
                  {currentModule.examples && currentModule.examples.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-slate-100">
                      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Icons.Lightbulb className="w-4 h-4 text-amber-500" />
                        Examples & Technologies
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {currentModule.examples.map((example, i) => {
                          const desc = getTechDescription(example);
                          return (
                            <div key={i} className="relative group">
                              <span
                                className="inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-medium bg-slate-50 text-slate-700 border border-slate-200 shadow-sm cursor-help hover:bg-emerald-50 hover:border-emerald-200 hover:text-emerald-800 transition-colors"
                              >
                                {example}
                              </span>
                              <div className="absolute bottom-full left-0 sm:left-1/2 sm:-translate-x-1/2 mb-2 w-64 max-w-[85vw] p-3 bg-slate-900 text-slate-50 text-xs rounded-lg shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-[100] pointer-events-none">
                                {desc}
                                <div className="absolute top-full left-6 sm:left-1/2 sm:-translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-900"></div>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Best Practices */}
                  {currentModule.bestPractices && currentModule.bestPractices.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-slate-100">
                      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4 flex items-center gap-2">
                        <Icons.CheckCircle className="w-4 h-4 text-emerald-500" />
                        Best Practices
                      </h3>
                      <ul className="space-y-3">
                        {currentModule.bestPractices.map((practice, i) => (
                          <li key={i} className="flex items-start gap-3 text-slate-700 bg-emerald-50/50 p-3 rounded-lg border border-emerald-100">
                            <Icons.Check className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{practice}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Children Grid */}
              {currentModule.children && currentModule.children.length > 0 && (
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-2">
                    <Icons.Network className="w-5 h-5 text-slate-400" />
                    Components Inside
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {currentModule.children.map((child) => (
                      <motion.button
                        key={child.id}
                        onClick={() => handleNavigate(child)}
                        whileHover={{ scale: 1.02, y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        className="text-left bg-white p-6 rounded-xl shadow-sm border border-slate-200 hover:border-emerald-400 hover:shadow-md hover:ring-1 hover:ring-emerald-400 transition-all group flex flex-col h-full relative overflow-hidden"
                      >
                        <div className="absolute top-0 right-0 p-4 opacity-[0.03] group-hover:opacity-10 transition-opacity pointer-events-none">
                          <IconComponent name={child.icon} className="w-24 h-24 text-emerald-900" />
                        </div>
                        
                        <div className="relative z-10 flex flex-col h-full">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="bg-slate-100 p-2 rounded-lg group-hover:bg-emerald-100 group-hover:text-emerald-700 transition-colors border border-transparent group-hover:border-emerald-200">
                              <IconComponent name={child.icon} className="w-5 h-5 text-slate-600 group-hover:text-emerald-700" />
                            </div>
                            <h4 className="font-semibold text-slate-900 group-hover:text-emerald-800 transition-colors">
                              {child.title}
                            </h4>
                          </div>
                          <p className="text-sm text-slate-500 leading-relaxed flex-grow">
                            {child.shortDesc}
                          </p>
                          
                          <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-slate-400 group-hover:text-emerald-600 transition-colors">
                            <span>{child.children ? `${child.children.length} sub-components` : 'View details'}</span>
                            <div className="flex items-center gap-1">
                              <span>Explore</span>
                              <Icons.ArrowRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                            </div>
                          </div>
                        </div>
                      </motion.button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
      ) : (
        <ArchitectureDiagram />
      )}
    </div>
  );
}
