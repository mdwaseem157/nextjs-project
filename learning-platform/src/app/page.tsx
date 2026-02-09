import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="font-sans pb-32 pt-8 px-8">
      {/* Header */}
      <header className="flex items-center justify-between mb-12 animate-fade-in">
        <div className="flex items-center gap-4">
          {/* Mobile Menu Trigger (Visible only on mobile) */}
          <div className="md:hidden size-10 rounded-full glass-button flex items-center justify-center">
            <img
              alt="User"
              className="w-full h-full rounded-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCq_mjbahTGvIxoHcKRm-xfrM8woTz3a15X7ybKjfq3RKyXvYee0FBJwun05cal5EGpHKWrPsuwP_NLdQJNMY6-OocqDlVSe0qKrHPEae0hVoisml3KW6IpyAHukN6YYi341cEwkmo0mZ_8ho0BD3PvoeS_6F6C8qscjS6Qly09xYKWRWNH9ylQGyVnWx81UId2bX4FIRcyvWysTJ38ggsaaAuUv9RBAuMi9tY5pBgS74o8f1OC8lUJIw1LI2HkW3sG85JW_pweWaC8"
            />
          </div>
          <div>
            <h1 className="text-sm font-medium text-slate-400">Welcome back,</h1>
            <p className="text-3xl font-display font-bold text-white tracking-wide">Sarah Chen</p>
          </div>
        </div>
        <button className="glass-button size-12 rounded-full flex items-center justify-center relative group">
          <span className="material-symbols-outlined text-white group-hover:text-neon-cyan transition-colors">notifications</span>
          <span className="absolute top-3 right-3 size-2 bg-neon-pink rounded-full shadow-[0_0_10px_#ff0099]"></span>
        </button>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Content Area */}
        <div className="lg:col-span-8 space-y-8">
          {/* Hero Section: Active Learning */}
          <section className="glass-panel p-8 relative overflow-hidden rounded-3xl animate-slide-up">
            <div className="absolute top-0 right-0 p-32 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="relative size-40 shrink-0">
                {/* Glowing Progress Ring */}
                <svg className="size-full rotate-[-90deg]">
                  <circle cx="50%" cy="50%" r="45%" fill="transparent" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
                  <circle cx="50%" cy="50%" r="45%" fill="transparent" stroke="#00f3ff" strokeWidth="8" strokeDasharray="283" strokeDashoffset="60" strokeLinecap="round" className="drop-shadow-[0_0_10px_rgba(0,243,255,0.5)]" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-bold text-white">78%</span>
                  <span className="text-[10px] uppercase tracking-widest text-slate-400">Complete</span>
                </div>
              </div>

              <div className="text-center md:text-left flex-1">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 backdrop-blur-md mb-3">
                  <span className="size-2 bg-neon-cyan rounded-full animate-pulse"></span>
                  <span className="text-xs font-bold text-neon-cyan uppercase tracking-wider">In Progress</span>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">Generative AI Masterclass</h2>
                <p className="text-slate-400 mb-6">Module 3: Large Language Model Architectures. Dive into Transformers.</p>

                <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                  <Link href="/learning-path">
                    <button className="px-8 py-3 bg-primary text-white font-bold rounded-xl shadow-[0_0_20px_rgba(19,91,236,0.4)] hover:shadow-[0_0_30px_rgba(19,91,236,0.6)] hover:scale-105 transition-all duration-300 flex items-center gap-2">
                      <span className="material-symbols-outlined">play_arrow</span>
                      Resume
                    </button>
                  </Link>
                  <Link href="/quiz">
                    <button className="glass-button px-6 py-3 text-white font-bold rounded-xl flex items-center gap-2 hover:text-neon-pink hover:border-neon-pink/50">
                      <span className="material-symbols-outlined">quiz</span>
                      Take Quiz
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* AI Recommendations */}
          <section className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <span className="material-symbols-outlined text-neon-purple">auto_awesome</span>
                AI Recommended
              </h3>
              <button className="text-sm font-medium text-slate-400 hover:text-white transition-colors">View All</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Card 1 */}
              <div className="glass-panel p-5 rounded-3xl group cursor-pointer hover:bg-white/10 transition-colors">
                <div className="h-32 rounded-2xl bg-gradient-to-br from-purple-900 to-slate-900 relative overflow-hidden mb-4">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuB05PC_MFD9SjsTJJQp7QoyOXw2KxDib7ETP9YcFUOugB_ZYVwjQn4akdTTKfxYQs_L2ercVFdgikHYXfNUq11ycPcUKHH_1eML6qla5pfVFrK8zJgLIIt1Wr7wAoYtv2kKa6MFmIHAsUnLZh1kYrOokr56AfgNM8d6Qnc9_FrfGRkPTiRuUei9S2rYsRue9FVABkubK6fj5cw23zSAK07CxPQAEs-jdQlqcTtCZ1VtRpYUWOATgq1koLt6stadlWcI13oBSLFjFJR5" className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500" alt="Course" />
                  <div className="absolute top-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-xs font-bold text-white border border-white/10">30 min</div>
                </div>
                <h4 className="text-lg font-bold text-white mb-1 group-hover:text-neon-purple transition-colors">Prompt Engineering Pro</h4>
                <p className="text-sm text-slate-400 mb-4 line-clamp-2">Learn to craft perfect prompts for Midjourney and GPT-4.</p>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-1 rounded bg-white/5 text-slate-300 border border-white/5">AI Skills</span>
                  <span className="text-[10px] font-bold px-2 py-1 rounded bg-white/5 text-slate-300 border border-white/5">Advanced</span>
                </div>
              </div>
              {/* Card 2 */}
              <div className="glass-panel p-5 rounded-3xl group cursor-pointer hover:bg-white/10 transition-colors">
                <div className="h-32 rounded-2xl bg-gradient-to-br from-blue-900 to-slate-900 relative overflow-hidden mb-4">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBxRl6LVh6NVjffUyA1kaYe7ijDlzkeTfydbysIvjU2h5DByLI_19hg8W1h4SOTxi1_j6HSJaUmyCEAlTkFyhavhpebNB8dFMvr-Y48Nd7F20GLlgot49jA2gc1jtjELqZl2FKfblI6lkMNFKilpXfeNdPAHICNAwWNuuhLAzgCW5iqA8oELdZYt1nHcu2zyLKrjcQl1C7Ddpc5fLq4U-QMpf2Zov5EsZAZQckHVlEX1eigldchV9pltyykiKR-0kgly8Hfh5dOZa-t" className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-500" alt="Course" />
                  <div className="absolute top-2 right-2 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-xs font-bold text-white border border-white/10">45 min</div>
                </div>
                <h4 className="text-lg font-bold text-white mb-1 group-hover:text-neon-cyan transition-colors">React Server Components</h4>
                <p className="text-sm text-slate-400 mb-4 line-clamp-2">Deep dive into Next.js 14 App Router and RSC architecture.</p>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-1 rounded bg-white/5 text-slate-300 border border-white/5">Frontend</span>
                  <span className="text-[10px] font-bold px-2 py-1 rounded bg-white/5 text-slate-300 border border-white/5">Coding</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Sidebar / Widgets */}
        <div className="lg:col-span-4 space-y-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="glass-panel p-4 rounded-3xl flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-bold text-white mb-1">12</span>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Day Streak</span>
            </div>
            <div className="glass-panel p-4 rounded-3xl flex flex-col items-center justify-center text-center">
              <span className="text-3xl font-bold text-neon-pink mb-1">2.4k</span>
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">XP Earned</span>
            </div>
          </div>

          {/* Topic Galaxy / Tags */}
          <div className="glass-panel p-6 rounded-3xl">
            <h3 className="font-bold text-white mb-4">Explore Topics</h3>
            <div className="flex flex-wrap gap-2">
              {['Python', 'Design', 'AI', 'Cloud', 'Security', 'Data', 'DevOps', 'Product'].map((tag, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/5 hover:border-white/20 text-xs font-medium text-slate-300 cursor-pointer transition-all hover:scale-105 hover:text-white hover:shadow-[0_0_10px_rgba(255,255,255,0.1)]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Daily Challenge */}
          <div className="glass-panel p-6 rounded-3xl relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-neon-purple/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-neon-purple uppercase tracking-wider">Daily Challenge</span>
                <span className="material-symbols-outlined text-neon-purple">event_available</span>
              </div>
              <h4 className="text-lg font-bold text-white mb-2">Algorithm & Data Structures</h4>
              <p className="text-sm text-slate-400 mb-4">Complete 3 problems to keep your streak alive.</p>
              <button className="w-full py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/10 text-white text-sm font-bold transition-all">Start Now</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
