import Link from "next/link";

export default function Profile() {
    return (
        <div className="text-white font-sans min-h-screen pb-32">
            <div className="font-sans">
                {/* Header */}
                <header className="mb-12 animate-fade-in">
                    <h1 className="text-4xl font-display font-bold tracking-tight mb-2 text-white drop-shadow-lg">My Profile</h1>
                    <p className="text-slate-400 text-lg">Manage your account, view stats, and track growing skills.</p>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left Column: Profile Card & Quick Stats */}
                    <div className="lg:col-span-4 space-y-8 animate-slide-up">
                        {/* Profile Card */}
                        <div className="glass-panel p-8 rounded-3xl text-center relative overflow-hidden group">
                            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-50"></div>
                            <div className="relative z-10 flex flex-col items-center">
                                <div className="relative mb-6">
                                    <div className="size-32 rounded-full p-1 bg-gradient-to-br from-neon-cyan to-neon-purple shadow-[0_0_30px_rgba(0,243,255,0.3)]">
                                        <div
                                            className="w-full h-full rounded-full bg-cover bg-center border-4 border-black"
                                            style={{
                                                backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCop-SUj1tfsvjTpEGbmfl2Bc3VGDUvfWqsrK3uQhWjAKlP7NfYoU3cyQF0y8fm79JtNgRh-LZoXO1Ejt6oJrhjM9Uw5tsWefpM9064yXD4CamVRYxgo9MW_22BlYEEeBD5EhIB8IdcdPwSaUWmd4oBtP8oV3KfdEYbwoDDQG-eFyNw473zziJrqAFHByPd9c__ziT8y7m_mTxX9bsO9n6cNQAWONFBbAmtEYDgkk7Cq_Drli-ASwT8s-Fh31YA-VMlKZgKUN80j5JZ')",
                                            }}
                                        ></div>
                                    </div>
                                    <div className="absolute bottom-1 right-1 bg-white dark:bg-black p-1.5 rounded-full border border-white/10 shadow-lg">
                                        <div className="size-4 rounded-full bg-green-500 animate-pulse"></div>
                                    </div>
                                </div>
                                <h2 className="text-3xl font-bold text-white mb-1">Alex Rivera</h2>
                                <p className="text-neon-cyan font-medium mb-4 uppercase tracking-widest text-xs">Senior Software Engineer</p>
                                <div className="flex items-center gap-2 text-slate-400 text-sm bg-white/5 px-4 py-1.5 rounded-full border border-white/10">
                                    <span className="material-symbols-outlined text-sm">location_on</span>
                                    San Francisco, CA
                                </div>
                            </div>
                        </div>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="glass-panel p-5 rounded-2xl flex flex-col items-center justify-center text-center">
                                <span className="text-3xl font-bold text-white mb-1">12</span>
                                <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Courses</span>
                            </div>
                            <div className="glass-panel p-5 rounded-2xl flex flex-col items-center justify-center text-center">
                                <span className="text-3xl font-bold text-neon-purple mb-1">850</span>
                                <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">XP Earned</span>
                            </div>
                            <div className="glass-panel p-5 rounded-2xl flex flex-col items-center justify-center text-center">
                                <span className="text-3xl font-bold text-neon-pink mb-1">5</span>
                                <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Certificates</span>
                            </div>
                            <div className="glass-panel p-5 rounded-2xl flex flex-col items-center justify-center text-center">
                                <div className="flex items-center gap-1 mb-1">
                                    <span className="text-3xl font-bold text-neon-cyan">14</span>
                                    <span className="material-symbols-outlined text-neon-cyan">local_fire_department</span>
                                </div>
                                <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Day Streak</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Radar Chart & Skills */}
                    <div className="lg:col-span-8 space-y-8 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                        {/* Radar Chart Section */}
                        <div className="glass-panel p-8 rounded-3xl border border-white/10 relative">
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <h3 className="font-bold text-xl text-white flex items-center gap-2">
                                        <span className="material-symbols-outlined text-neon-cyan">radar</span>
                                        Skill Proficiency
                                    </h3>
                                    <p className="text-sm text-slate-400">Current proficiency vs. Organizational Target</p>
                                </div>
                                <div className="bg-neon-cyan/10 text-neon-cyan text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider border border-neon-cyan/20 shadow-[0_0_10px_rgba(0,243,255,0.2)]">
                                    Updated Today
                                </div>
                            </div>

                            <div className="flex flex-col md:flex-row items-center justify-center gap-12">
                                {/* SVG Radar Chart */}
                                <div className="relative w-64 h-64 md:w-80 md:h-80 aspect-square flex items-center justify-center">
                                    <svg className="w-full h-full transform -rotate-30 drop-shadow-[0_0_20px_rgba(0,0,0,0.5)]" viewBox="0 0 200 200">
                                        {/* Grid Lines */}
                                        <polygon className="stroke-white/10 stroke-[1] fill-none" points="100,20 169,60 169,140 100,180 31,140 31,60"></polygon>
                                        <polygon className="stroke-white/10 stroke-[1] fill-none" points="100,40 152,70 152,130 100,160 48,130 48,70"></polygon>
                                        <polygon className="stroke-white/10 stroke-[1] fill-none" points="100,60 135,80 135,120 100,140 65,120 65,80"></polygon>
                                        <polygon className="stroke-white/10 stroke-[1] fill-none" points="100,80 117,90 117,110 100,120 83,110 83,90"></polygon>
                                        {/* Axis Lines */}
                                        <line className="stroke-white/10 stroke-[1]" x1="100" x2="100" y1="100" y2="20"></line>
                                        <line className="stroke-white/10 stroke-[1]" x1="100" x2="169" y1="100" y2="60"></line>
                                        <line className="stroke-white/10 stroke-[1]" x1="100" x2="169" y1="100" y2="140"></line>
                                        <line className="stroke-white/10 stroke-[1]" x1="100" x2="100" y1="100" y2="180"></line>
                                        <line className="stroke-white/10 stroke-[1]" x1="100" x2="31" y1="100" y2="140"></line>
                                        <line className="stroke-white/10 stroke-[1]" x1="100" x2="31" y1="100" y2="60"></line>
                                        {/* Target Data (The Dashed Polygon) */}
                                        <polygon
                                            className="fill-white/5 stroke-white/40 stroke-[1.5] stroke-dashed"
                                            points="100,30 155,68 155,132 100,170 45,132 45,68"
                                            style={{ strokeDasharray: 4 }}
                                        ></polygon>
                                        {/* Current Data (The Primary Polygon) */}
                                        <polygon
                                            className="fill-neon-cyan/20 stroke-neon-cyan stroke-[2] filter drop-shadow-[0_0_8px_rgba(0,243,255,0.5)]"
                                            points="100,50 140,80 160,135 100,160 50,110 50,70"
                                        ></polygon>
                                    </svg>
                                    {/* Labels */}
                                    <span className="absolute top-0 left-1/2 -translate-x-1/2 text-[10px] font-bold text-neon-cyan tracking-widest">CODING</span>
                                    <span className="absolute top-[25%] -right-4 text-[10px] font-bold text-slate-400 tracking-widest">CLOUD</span>
                                    <span className="absolute bottom-[25%] -right-6 text-[10px] font-bold text-slate-400 tracking-widest">SECURITY</span>
                                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 text-[10px] font-bold text-slate-400 tracking-widest">LEADERSHIP</span>
                                    <span className="absolute bottom-[25%] -left-8 text-[10px] font-bold text-slate-400 tracking-widest">SOFT SKILLS</span>
                                    <span className="absolute top-[25%] -left-6 text-[10px] font-bold text-slate-400 tracking-widest">PRODUCT</span>
                                </div>

                                <div className="space-y-4">
                                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 max-w-sm">
                                        <h4 className="font-bold text-lg text-white mb-1">Gap Analysis</h4>
                                        <p className="text-sm text-slate-400 mb-3">You are 2 levels away from the Target for <span className="text-neon-cyan font-bold">Cloud Architecture</span>.</p>
                                        <button className="text-xs bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/50 px-3 py-1.5 rounded-lg font-bold hover:bg-neon-cyan hover:text-black transition-all">View Recommended Course</button>
                                    </div>
                                    <div className="flex gap-6">
                                        <div className="flex items-center gap-2">
                                            <div className="size-3 rounded-full bg-neon-cyan shadow-[0_0_10px_#00f3ff]"></div>
                                            <span className="text-sm font-bold text-white">Current</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <div className="size-3 rounded-full border border-dashed border-slate-400"></div>
                                            <span className="text-sm font-bold text-slate-500">Target</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Verified Skills List */}
                        <div>
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-xl text-white">Verified Skills</h3>
                                <button className="text-neon-cyan text-sm font-bold hover:underline">See all</button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {/* Skill Item 1 */}
                                <div className="glass-panel p-4 rounded-2xl flex items-center gap-4 hover:bg-white/5 transition-colors group cursor-pointer">
                                    <div className="size-14 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 border border-blue-500/30 group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-2xl">code</span>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-white group-hover:text-blue-400 transition-colors">Advanced React</h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[10px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded border border-green-500/30 font-bold tracking-wider">VERIFIED</span>
                                            <span className="text-xs text-slate-500">Oct 12, 2023</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Skill Item 2 */}
                                <div className="glass-panel p-4 rounded-2xl flex items-center gap-4 hover:bg-white/5 transition-colors group cursor-pointer">
                                    <div className="size-14 rounded-xl bg-neon-pink/20 flex items-center justify-center text-neon-pink border border-neon-pink/30 group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-2xl">shield</span>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-white group-hover:text-neon-pink transition-colors">Cybersecurity</h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[10px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded border border-green-500/30 font-bold tracking-wider">VERIFIED</span>
                                            <span className="text-xs text-slate-500">Jan 05, 2024</span>
                                        </div>
                                    </div>
                                </div>

                                {/* Skill Item 3 */}
                                <div className="glass-panel p-4 rounded-2xl flex items-center gap-4 hover:bg-white/5 transition-colors group cursor-pointer">
                                    <div className="size-14 rounded-xl bg-neon-purple/20 flex items-center justify-center text-neon-purple border border-neon-purple/30 group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-2xl">groups</span>
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="font-bold text-white group-hover:text-neon-purple transition-colors">Agile Leadership</h4>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="text-[10px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded border border-green-500/30 font-bold tracking-wider">VERIFIED</span>
                                            <span className="text-xs text-slate-500">Mar 20, 2024</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
