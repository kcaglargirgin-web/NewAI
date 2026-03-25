import { motion } from 'motion/react';
import * as Icons from 'lucide-react';

const Block = ({ 
  title, 
  desc, 
  icon: Icon, 
  color, 
  delay = 0,
  children
}: { 
  title: string; 
  desc?: string; 
  icon: any; 
  color: 'slate' | 'blue' | 'amber' | 'emerald' | 'purple' | 'indigo';
  delay?: number;
  children?: React.ReactNode;
}) => {
  const colorStyles = {
    slate: 'border-slate-300 bg-slate-50 text-slate-900',
    blue: 'border-blue-300 bg-blue-50 text-blue-900',
    amber: 'border-amber-300 bg-amber-50 text-amber-900',
    emerald: 'border-emerald-300 bg-emerald-50 text-emerald-900',
    purple: 'border-purple-300 bg-purple-50 text-purple-900',
    indigo: 'border-indigo-300 bg-indigo-50 text-indigo-900',
  };

  const iconColors = {
    slate: 'text-slate-600 bg-slate-200',
    blue: 'text-blue-600 bg-blue-200',
    amber: 'text-amber-600 bg-amber-200',
    emerald: 'text-emerald-600 bg-emerald-200',
    purple: 'text-purple-600 bg-purple-200',
    indigo: 'text-indigo-600 bg-indigo-200',
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      className={`relative w-full md:w-96 border-2 rounded-2xl p-5 shadow-sm flex flex-col items-center text-center z-10 ${colorStyles[color]}`}
    >
      <div className={`p-3 rounded-xl mb-3 ${iconColors[color]}`}>
        <Icon className="w-6 h-6" />
      </div>
      <h3 className="font-bold text-lg mb-1">{title}</h3>
      {desc && <p className="text-sm opacity-80">{desc}</p>}
      {children && <div className="w-full mt-4">{children}</div>}
    </motion.div>
  );
};

const MiniBlock = ({ title, color }: { title: string, color: string }) => (
  <div className={`text-xs font-semibold py-2 px-3 rounded-lg border bg-white shadow-sm ${color}`}>
    {title}
  </div>
);

const Arrow = ({ delay = 0 }: { delay?: number }) => (
  <motion.div 
    initial={{ opacity: 0, height: 0 }}
    animate={{ opacity: 1, height: 32 }}
    transition={{ duration: 0.3, delay }}
    className="w-0.5 bg-slate-300 flex items-end justify-center z-0"
  >
    <Icons.ChevronDown className="w-5 h-5 text-slate-400 translate-y-3" />
  </motion.div>
);

export default function ArchitectureDiagram() {
  return (
    <div className="w-full max-w-6xl mx-auto p-4 sm:p-8 overflow-x-hidden">
      <div className="relative flex flex-col items-center pt-20 pb-16 px-4">
        
        {/* Background Wrapper for Observability & Infra */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="absolute inset-0 border-2 border-dashed border-slate-300 rounded-[3rem] bg-slate-50/30 pointer-events-none hidden lg:block z-0"
        >
          <div className="absolute top-6 left-8 flex items-center gap-2 text-slate-500 font-bold tracking-widest uppercase text-sm">
            <Icons.Activity className="w-5 h-5" />
            Infrastructure, Observability & Eval
          </div>
          <div className="absolute bottom-6 right-8 flex items-center gap-2 text-slate-500 font-bold tracking-widest uppercase text-sm">
            <Icons.Layers className="w-5 h-5" />
            K8s / KEDA / GPU Nodes
          </div>
        </motion.div>

        {/* 1. Client */}
        <Block title="Client Applications" desc="Web, Mobile, API Consumers" icon={Icons.MonitorSmartphone} color="slate" delay={0} />
        <Arrow delay={0.1} />

        {/* 2. Gateway */}
        <Block title="API Gateway & Auth" desc="NGINX, Kong, OIDC, OPA" icon={Icons.Shield} color="blue" delay={0.2} />
        <Arrow delay={0.3} />

        {/* 3. Input Guardrails */}
        <Block title="Input Guardrails" desc="Prompt Injection & PII Filters" icon={Icons.Filter} color="amber" delay={0.4} />
        <Arrow delay={0.5} />

        {/* 4. The Core: Orchestration + RAG */}
        <div className="flex flex-col lg:flex-row items-center lg:items-stretch gap-6 w-full max-w-4xl justify-center z-10 relative my-2">
          
          {/* Orchestration */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="flex-1 border-2 border-emerald-400 bg-emerald-50 rounded-2xl p-6 shadow-sm flex flex-col"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-emerald-200 text-emerald-700">
                <Icons.BrainCircuit className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-emerald-900 text-lg">Orchestration (The Brain)</h3>
                <p className="text-sm text-emerald-700">LangChain, CrewAI, AutoGen</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4 flex-1 content-start">
              <MiniBlock title="Planning & Reasoning" color="text-emerald-800 border-emerald-200" />
              <MiniBlock title="A2A / Multi-Agent" color="text-emerald-800 border-emerald-200" />
              <MiniBlock title="MCP Clients & Tools" color="text-emerald-800 border-emerald-200" />
              <MiniBlock title="Short-term Memory" color="text-emerald-800 border-emerald-200" />
            </div>
          </motion.div>

          {/* Connection Arrow */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.8 }}
            className="flex items-center justify-center"
          >
            <Icons.ArrowLeftRight className="w-8 h-8 text-slate-400 rotate-90 lg:rotate-0" />
          </motion.div>

          {/* Data & Memory */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.6 }}
            className="flex-1 border-2 border-purple-400 bg-purple-50 rounded-2xl p-6 shadow-sm flex flex-col"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 rounded-lg bg-purple-200 text-purple-700">
                <Icons.DatabaseZap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-purple-900 text-lg">Data & Memory (RAG)</h3>
                <p className="text-sm text-purple-700">Pinecone, Milvus, dbt</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 mt-4 flex-1 content-start">
              <MiniBlock title="Vector DB" color="text-purple-800 border-purple-200" />
              <MiniBlock title="Feature Store" color="text-purple-800 border-purple-200" />
              <MiniBlock title="Data Pipelines" color="text-purple-800 border-purple-200" />
              <MiniBlock title="Semantic Cache" color="text-purple-800 border-purple-200" />
            </div>
          </motion.div>

        </div>

        <Arrow delay={0.7} />

        {/* 5. Model Serving */}
        <Block title="Model Serving & GPU" desc="vLLM, Triton, H100s, Quantization" icon={Icons.Server} color="indigo" delay={0.8}>
          <div className="flex justify-center gap-2 mt-2">
            <MiniBlock title="Inference Engine" color="text-indigo-800 border-indigo-200" />
            <MiniBlock title="GPU Hardware" color="text-indigo-800 border-indigo-200" />
          </div>
        </Block>

        <Arrow delay={0.9} />

        {/* 6. Output Guardrails */}
        <Block title="Output Guardrails" desc="Toxicity & Hallucination Checks" icon={Icons.Eye} color="amber" delay={1.0} />

        <Arrow delay={1.1} />

        {/* 7. Client (Return) */}
        <Block title="Client Applications" desc="Response returned to user" icon={Icons.MonitorSmartphone} color="slate" delay={1.2} />

      </div>
    </div>
  );
}
