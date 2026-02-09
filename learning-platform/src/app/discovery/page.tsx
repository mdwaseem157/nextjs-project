
import Link from "next/link";

export default function ContentDiscovery() {
    return (
        <div className="text-white font-sans min-h-screen pb-32">
            <main className="font-sans">
                {/* Header */}
                <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 animate-fade-in">
                    <div>
                        <h1 className="text-4xl font-display font-bold tracking-tight mb-2 text-white drop-shadow-lg">Explore Content</h1>
                        <p className="text-slate-400 text-lg">Discover new skills, courses, and certifications.</p>
                    </div>
                    {/* Search Bar */}
                    <div className="relative group w-full md:w-96">
                        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                            <span className="material-symbols-outlined text-slate-400 group-focus-within:text-neon-cyan transition-colors">search</span>
                        </div>
                        <input
                            className="block w-full pl-12 pr-4 py-4 glass-input rounded-2xl text-sm placeholder-slate-500 focus:ring-0 transition-all font-medium"
                            placeholder="Search skills, topics, or roles..."
                            type="text"
                        />
                        <div className="absolute inset-y-0 right-0 pr-2 flex items-center">
                            <button className="p-1.5 hover:bg-white/10 rounded-lg text-slate-400 hover:text-white transition-colors">
                                <span className="material-symbols-outlined text-[20px]">tune</span>
                            </button>
                        </div>
                    </div>
                </header>

                {/* Chips */}
                <div className="flex gap-3 mb-10 overflow-x-auto no-scrollbar py-2 animate-slide-up">
                    <button className="px-6 py-2 rounded-full bg-neon-cyan/20 text-neon-cyan border border-neon-cyan/50 text-xs font-bold whitespace-nowrap cursor-pointer hover:bg-neon-cyan/30 hover:shadow-[0_0_15px_rgba(0,243,255,0.4)] transition-all">All Topics</button>
                    {['Machine Learning', 'Cloud Architecture', 'Leadership', 'Cybersecurity', 'DevOps', 'Data Science'].map((topic) => (
                        <button key={topic} className="px-6 py-2 rounded-full glass-button text-slate-300 text-xs font-bold whitespace-nowrap cursor-pointer hover:text-white hover:border-white/40 transition-all">{topic}</button>
                    ))}
                </div>

                <div className="space-y-12 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                    {/* Required by Manager */}
                    <section>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-xl font-bold flex items-center gap-3 text-white">
                                Required by Manager
                                <span className="flex h-2 w-2 rounded-full bg-neon-pink shadow-[0_0_10px_#ff0099] animate-pulse"></span>
                            </h2>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <div className="relative group cursor-pointer glass-panel rounded-2xl overflow-hidden hover:scale-[1.02] transition-transform duration-500">
                                <div
                                    className="w-full h-56 bg-cover bg-center flex flex-col justify-end p-6 relative"
                                    style={{
                                        backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAZjOXZdwUCLzvqnZGuMlZd94gX5h9pjVLB1qLdc-2ByT6g5_2RcOy0PZvtR9VXc6eZC2f9TqJXv7KB1fEdzA6SlpBIxxKRDwMO9rowaEIfD2jkdmQZxyk0Mp6L033nFzeHeYPzAk1h0LcP0PGEbDOhBKJ5EfrQZu4vXSZQ2BR_SHnMuqMWOOYfARG4ElgPQs2JtrAEHrXnFllVysSp8n2aYQSsvh6BU9eVoenRsUo7a1yTD6fr5GnAZB6CwFQTnpjHFLrZoD5H1wYS')",
                                    }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"></div>
                                    <div className="relative z-10">
                                        <div className="flex items-center gap-3 mb-3">
                                            <span className="px-3 py-1 rounded bg-neon-pink/20 text-[10px] font-bold text-neon-pink border border-neon-pink/50 uppercase tracking-widest shadow-[0_0_10px_rgba(255,0,153,0.3)]">Mandatory</span>
                                            <span className="flex items-center gap-1 text-[10px] font-bold text-slate-300">
                                                <span className="material-symbols-outlined text-[14px]">timer</span> 45 min
                                            </span>
                                        </div>
                                        <h3 className="text-white font-bold text-xl leading-tight mb-1 group-hover:text-neon-pink transition-colors">Q3 Security Compliance</h3>
                                        <p className="text-slate-400 text-sm">Completion required by Oct 15</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* AI Recommended - Featured */}
                    <section className="glass-panel border-neon-cyan/20 rounded-3xl p-1 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
                        <div className="bg-black/40 rounded-[22px] p-6 md:p-8 backdrop-blur-sm">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="size-10 rounded-full bg-neon-cyan/10 flex items-center justify-center border border-neon-cyan/30">
                                    <span className="material-symbols-outlined text-neon-cyan text-xl animate-pulse">auto_awesome</span>
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white tracking-wide">AI Pick For You</h2>
                                    <p className="text-xs text-neon-cyan font-bold uppercase tracking-widest">Based on your activity</p>
                                </div>
                            </div>
                            <div className="flex flex-col md:flex-row gap-8 items-center">
                                <div
                                    className="w-full md:w-72 h-48 rounded-2xl bg-cover bg-center shrink-0 shadow-2xl shadow-black/50 group-hover:scale-105 transition-transform duration-500 border border-white/10"
                                    style={{
                                        backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuBRsu9BjDEaeUMGtJm3zbrNWY3W_Bj9ivG19qdS6fDjwpwTsQqoxPw010ctn1HJGZOCmnZWxcQK_3F7vZTzg-PvE5gJ7Jf9IPbSU7PBrrJxMiNQ8aQwSxj6VLqfmpSfk7Ny11Jq0-1vBrYqV4Jut_0rNvk-4OoUeZHuWJ4ay1TWnZkSOxDauCJM_imF_16tvmncd0G--EyI1yu2I4piuJ5m1gEm8V0o4Sf_ztNAW-fIDDYGSGq8nFJvOCActJwLEx9FO901uVgjXxRX')",
                                    }}
                                ></div>
                                <div className="flex-1">
                                    <div className="flex flex-wrap gap-2 mb-4">
                                        <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-slate-300 uppercase tracking-wider backdrop-blur-md">System Design</span>
                                        <span className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-slate-300 uppercase tracking-wider backdrop-blur-md">Advanced</span>
                                    </div>
                                    <h3 className="font-bold text-3xl leading-tight mb-3 text-white">Advanced System Design Patterns</h3>
                                    <p className="text-slate-400 mb-8 max-w-2xl leading-relaxed">Based on your recent interest in Distributed Systems. Learn how to architect scalable, resilient, and maintainable systems using modern patterns.</p>
                                    <div className="flex flex-wrap items-center gap-6">
                                        <button className="px-8 py-3 bg-neon-cyan text-black font-bold rounded-xl hover:bg-neon-cyan/90 transition-all shadow-[0_0_20px_rgba(0,243,255,0.4)] hover:shadow-[0_0_30px_rgba(0,243,255,0.6)] hover:scale-105 flex items-center gap-2">
                                            <span className="material-symbols-outlined">play_arrow</span>
                                            Start Course
                                        </button>
                                        <div className="flex items-center gap-6 text-sm text-slate-400">
                                            <span className="flex items-center gap-2 font-bold">
                                                <span className="material-symbols-outlined text-[20px] text-neon-cyan">quiz</span> 3 Quizzes
                                            </span>
                                            <span className="flex items-center gap-2 font-bold">
                                                <span className="material-symbols-outlined text-[20px] text-neon-cyan">history</span> 2.5 Hours
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Trending in Tech */}
                    <section>
                        <div className="flex items-center justify-between mb-6">
                            <h2 className="text-2xl font-bold text-white">Trending in Tech</h2>
                            <button className="text-sm font-bold text-neon-cyan hover:text-white transition-colors uppercase tracking-wider">View All</button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                            {/* Card 1 */}
                            <div className="flex flex-col gap-4 cursor-pointer group glass-panel p-4 rounded-2xl hover:bg-white/10 transition-colors">
                                <div
                                    className="h-44 rounded-xl bg-slate-800 relative bg-cover bg-center overflow-hidden border border-white/5"
                                    style={{
                                        backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCzuo3yPWtR_voOib25n5SnLfskSA7kf2DiUymE7l935ljeWI2uBR3_H2PRSYLX3XAe1W_84dZzLUP1zhN6tRYOalpYZi1ZGm2WFHPdDlYyL-O8bScV_4ntkiC5IWWRqCbG0WHqIcKVVgIKqx7r_wI68b0LL1N144UuDJRYO-EDPRXI1EgheYFOewJESMcJuT7XMblTcBO3UU6w73xUQYSiEEJc0_DGakM66xUw1ibbBJBuTHNH-n5Dx5TT0pZz5mNA06olbuj8m0YA')",
                                    }}
                                >
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
                                    <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md rounded-full p-2 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-white text-[20px]">play_circle</span>
                                    </div>
                                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md rounded-lg px-2 py-1 border border-white/10">
                                        <p className="text-[10px] text-white font-bold">12 min</p>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white line-clamp-1 group-hover:text-neon-cyan transition-colors mb-1">Intro to Generative AI</h3>
                                    <div className="flex items-center gap-2">
                                        <span className="size-2 rounded-full bg-neon-purple"></span>
                                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Video Course</p>
                                    </div>
                                </div>
                            </div>
                            {/* Card 2 */}
                            <div className="flex flex-col gap-4 cursor-pointer group glass-panel p-4 rounded-2xl hover:bg-white/10 transition-colors">
                                <div
                                    className="h-44 rounded-xl bg-slate-800 relative bg-cover bg-center overflow-hidden border border-white/5"
                                    style={{
                                        backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCxTtNtjJOr6joG_sA_fR9tDBXqhYmpYksFPScYItOKgfCb9uU-QUADu-wHuN6d3O6JHcaZbao2Uk42AFnEesZTvbxXU7j4_NjUHeqq9qmgZcjiTfeoNfAqRqTVQGv1qy5QpYnrdJXbb0wMhk7ATU_B1bGsYMQEREqEOmrVq4UJ4L2MB0Y5iFFVdoGWm_-h-VUGbfGX6K_KmjHEPu4WhsLlgAq95vnOUHgY980wvqpXS85lfV0W_Gquj7OFHVYPldB40KYecTHniN2r')",
                                    }}
                                >
                                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors"></div>
                                    <div className="absolute top-3 right-3 bg-black/50 backdrop-blur-md rounded-full p-2 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                                        <span className="material-symbols-outlined text-white text-[20px]">article</span>
                                    </div>
                                    <div className="absolute bottom-3 left-3 bg-black/60 backdrop-blur-md rounded-lg px-2 py-1 border border-white/10">
                                        <p className="text-[10px] text-white font-bold">8 min</p>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg text-white line-clamp-1 group-hover:text-neon-cyan transition-colors mb-1">Edge Computing 2024</h3>
                                    <div className="flex items-center gap-2">
                                        <span className="size-2 rounded-full bg-neon-cyan"></span>
                                        <p className="text-xs text-slate-400 font-medium uppercase tracking-wide">Article</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}

