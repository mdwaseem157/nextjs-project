import Link from "next/link";

export default function LearningPath() {
    return (
        <div className="text-white font-sans min-h-screen pb-32">
            <div className="font-sans">
                {/* Header */}
                <header className="flex items-center justify-between mb-12 animate-fade-in">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4">
                            <span className="material-symbols-outlined text-sm text-neon-cyan">code</span>
                            <span className="text-xs font-bold text-slate-300 uppercase tracking-wider">Skill Path</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight mb-2 text-white drop-shadow-lg">Advanced Python</h1>
                        <p className="text-slate-400 text-lg">Master data science with Python ecosystem.</p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="text-right hidden sm:block">
                            <p className="text-sm font-medium text-slate-400 uppercase tracking-wider">Overall Progress</p>
                            <p className="text-neon-cyan font-bold text-xl drop-shadow-[0_0_8px_rgba(0,243,255,0.5)]">40% Complete</p>
                        </div>
                        <div className="size-16 rounded-full border-4 border-white/10 relative flex items-center justify-center bg-white/5 backdrop-blur-sm shadow-[0_0_20px_rgba(0,0,0,0.3)]">
                            <span className="text-sm font-bold text-white">4/10</span>
                            <svg className="absolute inset-0 size-full -rotate-90">
                                <circle cx="28" cy="28" r="26" fill="none" strokeWidth="4" stroke="currentColor" className="text-neon-cyan drop-shadow-[0_0_5px_#00f3ff]" strokeDasharray="163.3" strokeDashoffset="98" strokeLinecap="round" />
                            </svg>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Column: Timeline */}
                    <div className="lg:col-span-2">
                        <div className="glass-panel p-8 rounded-3xl animate-slide-up">
                            <h3 className="text-xl font-bold mb-8 text-white flex items-center gap-2">
                                <span className="material-symbols-outlined text-neon-purple">map</span>
                                Course Modules
                            </h3>
                            <div className="relative flex flex-col gap-0 pl-4">
                                {/* Timeline Line */}
                                <div className="absolute left-[23px] top-0 bottom-0 w-[2px] bg-white/5 z-0"></div>
                                <div className="absolute left-[23px] top-0 h-[40%] w-[2px] bg-gradient-to-b from-neon-cyan to-neon-purple z-[1] shadow-[0_0_10px_#00f3ff]"></div>

                                {/* Module 1: Mastered */}
                                <div className="relative flex gap-8 pb-12 group">
                                    <div className="z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-neon-cyan/20 text-neon-cyan shadow-[0_0_15px_rgba(0,243,255,0.3)] backdrop-blur-md border border-neon-cyan/50 ring-4 ring-black/20">
                                        <span className="material-symbols-outlined text-[24px]">check</span>
                                    </div>
                                    <div className="flex-1 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                                            <div>
                                                <h4 className="text-xl font-bold text-white group-hover:text-neon-cyan transition-colors">Python Environment Setup</h4>
                                                <p className="text-slate-400 text-sm mt-1">Virtual environments, Pipenv, and VS Code integration.</p>
                                            </div>
                                            <span className="px-3 py-1 bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20 text-xs font-bold rounded-full uppercase tracking-wider shadow-[0_0_10px_rgba(0,243,255,0.1)]">Completed</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Module 2: Mastered */}
                                <div className="relative flex gap-8 pb-12 group">
                                    <div className="z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-neon-cyan/20 text-neon-cyan shadow-[0_0_15px_rgba(0,243,255,0.3)] backdrop-blur-md border border-neon-cyan/50 ring-4 ring-black/20">
                                        <span className="material-symbols-outlined text-[24px]">check</span>
                                    </div>
                                    <div className="flex-1 opacity-60 group-hover:opacity-100 transition-opacity duration-300">
                                        <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                                            <div>
                                                <h4 className="text-xl font-bold text-white group-hover:text-neon-cyan transition-colors">NumPy & Vectorization</h4>
                                                <p className="text-slate-400 text-sm mt-1">High-performance computing with array-oriented operations.</p>
                                            </div>
                                            <span className="px-3 py-1 bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/20 text-xs font-bold rounded-full uppercase tracking-wider shadow-[0_0_10px_rgba(0,243,255,0.1)]">Completed</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Module 3: Current */}
                                <div className="relative flex gap-8 pb-12">
                                    <div className="z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-neon-purple text-white shadow-[0_0_20px_rgba(188,19,254,0.6)] ring-4 ring-black/20 animate-pulse-glow">
                                        <span className="material-symbols-outlined text-[24px]">play_arrow</span>
                                    </div>
                                    <div className="flex-1">
                                        <div className="p-6 rounded-2xl bg-white/5 border border-neon-purple/50 shadow-[0_0_30px_rgba(188,19,254,0.15)] relative overflow-hidden group">
                                            <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/5 to-transparent opacity-50"></div>
                                            <div className="relative z-10">
                                                <div className="flex justify-between items-start mb-4">
                                                    <span className="px-3 py-1 rounded-full bg-neon-purple/20 text-neon-purple border border-neon-purple/30 text-[10px] font-bold uppercase tracking-widest shadow-[0_0_10px_rgba(188,19,254,0.2)]">In Progress</span>
                                                    <span className="material-symbols-outlined text-neon-purple text-xl animate-bounce">auto_awesome</span>
                                                </div>
                                                <div>
                                                    <h4 className="text-2xl font-bold text-white mb-2 group-hover:text-neon-purple transition-colors">Advanced Data Wrangling</h4>
                                                    <p className="text-slate-300 text-sm mb-6 leading-relaxed">Personalized module focusing on multi-index DataFrames and custom aggregations. Optimized for your learning style.</p>
                                                </div>
                                                <div className="flex gap-4">
                                                    <Link href="/quiz" className="flex-1">
                                                        <button className="w-full h-12 bg-neon-purple hover:bg-neon-purple/90 text-white rounded-xl text-sm font-bold flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(188,19,254,0.4)] hover:shadow-[0_0_25px_rgba(188,19,254,0.6)] hover:scale-[1.02]">
                                                            <span className="material-symbols-outlined">play_circle</span>
                                                            Resume Module
                                                        </button>
                                                    </Link>
                                                    <button className="h-12 w-12 flex items-center justify-center rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 hover:border-white/40 transition-all text-white">
                                                        <span className="material-symbols-outlined">download</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Module 4: Locked */}
                                <div className="relative flex gap-8 pb-12 opacity-40 grayscale hover:grayscale-0 hover:opacity-70 transition-all duration-500">
                                    <div className="z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-white/10 text-slate-400 ring-4 ring-black/20 border border-white/10">
                                        <span className="material-symbols-outlined text-[24px]">lock</span>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-xl font-bold text-white">Statistical Modeling</h4>
                                        <p className="text-slate-400 text-sm mt-1">Hypothesis testing and regression analysis.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Sidebar Column: Skills & Info */}
                    <div className="lg:col-span-1 space-y-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                        <div className="glass-panel rounded-2xl overflow-hidden shadow-lg group">
                            <div className="h-40 bg-cover bg-center relative" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB1Ralk8_ueiFTTE-VmyY06XKh5Sok24KgUffUTOhZCapJrMswqr71xHCwCfAEi2YKPr1Zb0ftSX2jxf0YJtG1k1OMH3Tyn4xusiafqwFlBNxRJi2SXcn2uYJXA-L4w285zPU-1Vuq43QK1_o8NPDMeQdADb8uoYqyu-KauRghQ4PU13rQwS9Vc5vRqRt4Gz_ot1Q57S5UnEdu0M0rvMYaBw_QPhYL7Qt9pWktoVCSVyEwFyS-UEO7G36AkjLt97y8AqZj69x8J7jRA")' }}>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                                <div className="absolute bottom-4 left-4">
                                    <span className="px-2 py-1 rounded bg-black/60 backdrop-blur-md text-[10px] uppercase font-bold text-white border border-white/10">Resource Pack</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="font-bold text-lg text-white mb-3">Skills You'll Gain</h3>
                                <div className="flex flex-wrap gap-2">
                                    {["Pandas", "Scikit-Learn", "Optimization", "Big Data", "Data Viz"].map((skill) => (
                                        <span key={skill} className="px-3 py-1 rounded-lg bg-white/5 text-xs font-semibold text-slate-300 border border-white/10 hover:border-neon-cyan/50 hover:text-neon-cyan transition-colors cursor-default">{skill}</span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="glass-panel rounded-2xl p-6 border-l-4 border-l-neon-purple relative overflow-hidden">
                            <div className="absolute right-0 top-0 p-10 bg-neon-purple/10 blur-3xl rounded-full"></div>
                            <div className="relative z-10">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="size-8 rounded-full bg-neon-purple/20 flex items-center justify-center">
                                        <span className="material-symbols-outlined text-neon-purple text-lg">lightbulb</span>
                                    </div>
                                    <h3 className="font-bold text-lg text-white">Instructor Note</h3>
                                </div>
                                <p className="text-sm text-slate-300 italic leading-relaxed mb-4">"Focus on vectorization in the NumPy module. It's crucial for performance in later chapters."</p>
                                <div className="flex items-center gap-3">
                                    <div className="size-8 rounded-full bg-gradient-to-br from-slate-400 to-slate-600 border border-white/20"></div>
                                    <span className="text-xs font-bold text-white">Dr. Elena Rostova</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
