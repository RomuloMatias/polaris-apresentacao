import { useScroll, useTransform, motion, AnimatePresence } from 'motion/react';
import { useRef, useEffect, useState } from 'react';
import { Brain, MessageSquare, Target, TrendingUp, Bell, Search } from 'lucide-react';

const particlesData = Array.from({ length: 50 }).map((_, i) => ({
  id: i,
  x: (Math.random() - 0.5) * 100,
  y: (Math.random() - 0.5) * 100,
  delay: Math.random() * 2,
  duration: 3 + Math.random() * 4
}));

const ChaosParticles = ({ fast }: { fast: boolean }) => {
  return (
    <motion.div 
      className="absolute inset-0 overflow-hidden pointer-events-none"
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      {particlesData.map((p) => (
        <motion.div
          key={p.id}
          className="absolute top-1/2 left-1/2 w-1.5 h-1.5 bg-white/40 rounded-full"
          initial={{ 
            x: `${p.x}vw`, 
            y: `${p.y}vh`,
            opacity: 0
          }}
          animate={{
            x: [`${p.x}vw`, `${p.x + (Math.random() - 0.5) * 20}vw`, `${p.x}vw`],
            y: [`${p.y}vh`, `${p.y + (Math.random() - 0.5) * 20}vh`, `${p.y}vh`],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: fast ? p.duration * 0.3 : p.duration,
            repeat: Infinity,
            ease: "linear",
            delay: p.delay
          }}
        />
      ))}
    </motion.div>
  );
};

const FlashingWords = () => {
  const words = ["Qual o CAC?", "Por que a venda caiu?", "Onde está o gargalo?"];
  return (
    <motion.div 
      className="absolute inset-0 flex items-center justify-center pointer-events-none"
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      {words.map((word, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl md:text-5xl font-mono text-red-500/80 font-bold mix-blend-screen"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ 
            opacity: [0, 1, 0],
            scale: [0.8, 1.1, 0.8],
            x: (i - 1) * (typeof window !== 'undefined' ? window.innerWidth * 0.2 : 100),
            y: (i - 1) * 50 + (Math.random() - 0.5) * 100
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            delay: i * 0.5
          }}
        >
          {word}
        </motion.div>
      ))}
    </motion.div>
  );
};

const PolarisStar = ({ expand }: { expand: boolean }) => {
  return (
    <motion.div
      className="absolute bg-blue-400 rounded-full shadow-[0_0_100px_40px_rgba(96,165,250,0.8)]"
      initial={{ width: 0, height: 0, opacity: 0 }}
      animate={{ 
        width: expand ? '200vw' : 24, 
        height: expand ? '200vw' : 24,
        opacity: expand ? 0.05 : 1,
      }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
      transition={{ duration: expand ? 1.5 : 0.8, ease: "easeInOut" }}
    />
  );
};

const WireframeScan = () => {
  return (
    <motion.div 
      className="relative w-64 h-64 md:w-96 md:h-96 border border-blue-500/30 rounded-xl overflow-hidden bg-blue-900/10"
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.2, transition: { duration: 0.5 } }}
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#3b82f633_1px,transparent_1px),linear-gradient(to_bottom,#3b82f633_1px,transparent_1px)] bg-[size:2rem_2rem]" />
      <motion.div
        className="absolute left-0 right-0 h-1 bg-blue-400 shadow-[0_0_20px_5px_rgba(96,165,250,0.8)]"
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <Search className="w-16 h-16 text-blue-400 opacity-50" />
      </div>
    </motion.div>
  );
};

const Dashboard = () => {
  return (
    <motion.div 
      className="w-[90vw] max-w-4xl h-[60vh] bg-slate-900/40 backdrop-blur-xl border border-white/10 rounded-2xl p-6 grid grid-cols-3 gap-4 shadow-2xl"
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50, transition: { duration: 0.5 } }}
    >
      <div className="col-span-3 md:col-span-2 bg-white/5 rounded-xl p-6 flex flex-col justify-end border border-white/5">
        <div className="text-sm text-blue-200/60 uppercase tracking-wider mb-4">Receita Mensal</div>
        <div className="flex items-end gap-3 h-40">
          {[40, 70, 45, 90, 65, 100, 80].map((h, i) => (
            <motion.div 
              key={i}
              className="flex-1 bg-gradient-to-t from-blue-600/50 to-blue-400 rounded-t-md"
              initial={{ height: 0 }}
              animate={{ height: `${h}%` }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
            />
          ))}
        </div>
      </div>
      <div className="col-span-3 md:col-span-1 flex flex-col gap-4">
        <div className="flex-1 bg-white/5 rounded-xl p-6 flex flex-col items-center justify-center border border-white/5">
          <div className="text-sm text-blue-200/60 uppercase tracking-wider">CAC Atual</div>
          <div className="text-4xl font-mono text-white mt-2">R$ 42</div>
        </div>
        <div className="flex-1 bg-white/5 rounded-xl p-6 flex flex-col items-center justify-center border border-white/5">
          <div className="text-sm text-blue-200/60 uppercase tracking-wider">Conversão</div>
          <div className="text-4xl font-mono text-emerald-400 mt-2">+12%</div>
        </div>
      </div>
    </motion.div>
  );
};

const Waveform = () => {
  return (
    <motion.div 
      className="flex items-center gap-3"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.5 } }}
    >
      {[1, 2.5, 4, 2, 5, 3, 4, 2, 1].map((h, i) => (
        <motion.div
          key={i}
          className="w-4 bg-blue-400 rounded-full shadow-[0_0_15px_rgba(96,165,250,0.6)]"
          animate={{ height: [24, h * 24, 24] }}
          transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.1, ease: "easeInOut" }}
        />
      ))}
    </motion.div>
  );
};

const OrbitingAgents = () => {
  return (
    <motion.div 
      className="relative w-80 h-80 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      <div className="w-20 h-20 bg-blue-500 rounded-full shadow-[0_0_40px_rgba(59,130,246,0.6)] flex items-center justify-center z-10">
        <Brain className="w-10 h-10 text-white" />
      </div>

      <motion.div 
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-purple-500/20 backdrop-blur-md border border-purple-500/50 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(168,85,247,0.4)]">
          <Target className="w-6 h-6 text-purple-300" />
        </div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-14 h-14 bg-emerald-500/20 backdrop-blur-md border border-emerald-500/50 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(16,185,129,0.4)]">
          <TrendingUp className="w-6 h-6 text-emerald-300" />
        </div>
        <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-amber-500/20 backdrop-blur-md border border-amber-500/50 rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.4)]">
          <MessageSquare className="w-6 h-6 text-amber-300" />
        </div>
      </motion.div>
    </motion.div>
  );
};

const SmartNotification = () => {
  return (
    <motion.div 
      className="relative flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      <motion.div
        className="absolute w-40 h-40 border-2 border-blue-400/40 rounded-full"
        animate={{ scale: [1, 4], opacity: [1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeOut" }}
      />
      
      <motion.div 
        className="relative z-10 bg-slate-800/90 backdrop-blur-xl border border-slate-600 p-6 rounded-2xl shadow-2xl flex items-start gap-5 max-w-md"
        initial={{ y: 50, scale: 0.9 }}
        animate={{ y: 0, scale: 1 }}
      >
        <div className="w-12 h-12 bg-amber-500/20 rounded-full flex items-center justify-center shrink-0">
          <Bell className="w-6 h-6 text-amber-400" />
        </div>
        <div>
          <h3 className="text-white font-medium text-lg">Alerta de Conversão</h3>
          <p className="text-slate-300 text-sm mt-2 leading-relaxed">A taxa de conversão da campanha "Black Friday" caiu 15% na última hora. Sugestão: Pausar criativo B.</p>
          <button className="mt-4 px-5 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors w-full">
            Aplicar Sugestão
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Predictability = () => {
  return (
    <motion.div 
      className="flex flex-col items-center justify-center"
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, transition: { duration: 0.5 } }}
    >
      <div className="relative w-64 h-64 md:w-96 md:h-96">
        <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0ea5e9" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#0ea5e9" stopOpacity="1" />
            </linearGradient>
          </defs>
          <motion.path
            d="M 10 90 Q 40 90, 50 50 T 90 10"
            fill="transparent"
            stroke="url(#lineGradient)"
            strokeWidth="4"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          <motion.circle
            cx="90"
            cy="10"
            r="5"
            fill="#0ea5e9"
            className="drop-shadow-[0_0_10px_rgba(14,165,233,0.8)]"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 1.5, duration: 0.3 }}
          />
        </svg>
        <motion.div 
          className="absolute -top-4 -right-8 bg-emerald-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-xl"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.8 }}
        >
          ROI +340%
        </motion.div>
      </div>
    </motion.div>
  );
};

const TextOverlay = ({ scene }: { scene: number }) => {
  const texts = [
    "Você está navegando, ou apenas à deriva?",
    "Escalar no escuro é o caminho mais rápido para o naufrágio.",
    "Conheça Polaris. A sua estrela guia.",
    "Um ecossistema completo de Inteligência Artificial.",
    "Raio-X completo do seu negócio.",
    "Todos os seus dados em um único campo de visão.",
    "Pergunte. O Polaris responde.",
    "Um time de especialistas na ponta dos dedos.",
    "Nós avisamos antes que o problema aconteça.",
    "Fim das desculpas. Início da previsibilidade."
  ];

  return (
    <div className="absolute bottom-24 left-0 right-0 text-center px-6 z-50 pointer-events-none">
      <AnimatePresence mode="wait">
        <motion.h2
          key={scene}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
          className={`text-3xl md:text-5xl lg:text-6xl font-light tracking-tight max-w-5xl mx-auto leading-tight ${scene === 9 ? 'text-slate-900' : 'text-white'}`}
        >
          {texts[scene]}
        </motion.h2>
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const [scene, setScene] = useState(0);

  useEffect(() => {
    return scrollYProgress.on("change", (v) => {
      const newScene = Math.min(9, Math.floor(v * 10));
      if (newScene !== scene) setScene(newScene);
    });
  }, [scrollYProgress, scene]);

  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.15, 0.25, 0.85, 0.95],
    ["#050505", "#050505", "#0a192f", "#0a192f", "#f8fafc"]
  );

  const textColor = useTransform(
    scrollYProgress,
    [0, 0.85, 0.95],
    ["#ffffff", "#ffffff", "#0f172a"]
  );

  return (
    <div ref={containerRef} className="h-[1000vh] relative bg-[#050505]">
      <motion.div 
        className="fixed inset-0 flex items-center justify-center overflow-hidden"
        style={{ backgroundColor, color: textColor }}
      >
        <div className="relative w-full h-full flex items-center justify-center">
          <AnimatePresence>
            {(scene === 0 || scene === 1) && <ChaosParticles key="chaos" fast={scene === 1} />}
            {scene === 1 && <FlashingWords key="flashing" />}
            {(scene >= 2 && scene <= 3) && <PolarisStar key="star" expand={scene === 3} />}
            {scene === 4 && <WireframeScan key="wireframe" />}
            {scene === 5 && <Dashboard key="dashboard" />}
            {scene === 6 && <Waveform key="waveform" />}
            {scene === 7 && <OrbitingAgents key="agents" />}
            {scene === 8 && <SmartNotification key="notification" />}
            {scene === 9 && <Predictability key="predict" />}
          </AnimatePresence>
        </div>
        
        <TextOverlay scene={scene} />

        <motion.div 
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 pointer-events-none"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          style={{ color: textColor }}
        >
          <span className="text-xs uppercase tracking-widest font-medium">Role para explorar</span>
          <div className="w-[1px] h-8 bg-current opacity-50" />
        </motion.div>
      </motion.div>
    </div>
  );
}
