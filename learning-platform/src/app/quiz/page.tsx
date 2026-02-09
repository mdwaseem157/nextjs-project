import Link from "next/link";

export default function Quiz() {
    return (
        <div className="bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 min-h-screen flex flex-col font-sans">
            {/* Top App Bar */}
            <header className="sticky top-0 z-10 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
                <div className="flex items-center justify-between px-4 py-3">
                    <Link href="/learning-path" className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
                        <span className="material-symbols-outlined block">arrow_back_ios_new</span>
                    </Link>
                    <h1 className="text-base font-semibold">Interactive AI Quiz</h1>
                    <Link href="/dashboard" className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full transition-colors">
                        <span className="material-symbols-outlined block">close</span>
                    </Link>
                </div>
                {/* Progress Section */}
                <div className="px-6 pb-4 flex flex-col gap-2">
                    <div className="flex justify-between items-end">
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">Upskilling Progress</span>
                        <span className="text-xs font-bold text-primary">4 / 10</span>
                    </div>
                    <div className="h-2 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-primary transition-[width] duration-500 ease-in-out rounded-full" style={{ width: "40%" }}></div>
                    </div>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto px-6 py-6 space-y-8">
                {/* Question Area */}
                <section className="space-y-4">
                    <div className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                        Machine Learning Fundamentals
                    </div>
                    <h2 className="text-2xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white">
                        Which AI architectural pattern is best suited for real-time employee support bots that require long-range context handling?
                    </h2>
                </section>

                {/* Multiple Choice Options */}
                <section className="space-y-3">
                    <label className="group relative flex items-center p-4 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-primary/50 cursor-pointer transition-all">
                        <input className="sr-only peer" name="quiz-option" type="radio" />
                        <div className="flex flex-1 items-center gap-4">
                            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-slate-300 dark:border-slate-700 peer-checked:border-primary peer-checked:bg-primary transition-colors">
                                <div className="h-2 w-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                            </div>
                            <span className="text-base font-medium">Transformer Models</span>
                        </div>
                    </label>
                    <label className="group relative flex items-center p-4 rounded-xl border-2 border-primary/100 bg-primary/5 dark:bg-primary/10 cursor-pointer transition-all">
                        <input defaultChecked className="sr-only peer" name="quiz-option" type="radio" />
                        <div className="flex flex-1 items-center gap-4">
                            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-primary bg-primary transition-colors">
                                <div className="h-2 w-2 rounded-full bg-white opacity-100 transition-opacity"></div>
                            </div>
                            <span className="text-base font-semibold">Long Short-Term Memory (LSTM)</span>
                        </div>
                        {/* Correct/Selected Indicator */}
                        <span className="material-symbols-outlined text-primary">check_circle</span>
                    </label>
                    <label className="group relative flex items-center p-4 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-primary/50 cursor-pointer transition-all">
                        <input className="sr-only peer" name="quiz-option" type="radio" />
                        <div className="flex flex-1 items-center gap-4">
                            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-slate-300 dark:border-slate-700 peer-checked:border-primary peer-checked:bg-primary transition-colors">
                                <div className="h-2 w-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                            </div>
                            <span className="text-base font-medium">Recursive Neural Networks</span>
                        </div>
                    </label>
                    <label className="group relative flex items-center p-4 rounded-xl border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 hover:border-primary/50 cursor-pointer transition-all">
                        <input className="sr-only peer" name="quiz-option" type="radio" />
                        <div className="flex flex-1 items-center gap-4">
                            <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-slate-300 dark:border-slate-700 peer-checked:border-primary peer-checked:bg-primary transition-colors">
                                <div className="h-2 w-2 rounded-full bg-white opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                            </div>
                            <span className="text-base font-medium">Generative Adversarial Networks</span>
                        </div>
                    </label>
                </section>

                {/* AI Hint Button */}
                <div className="flex justify-center">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors text-sm font-semibold">
                        <span className="material-symbols-outlined text-[20px]">lightbulb</span>
                        AI Hint
                    </button>
                </div>

                {/* AI Explanation Section (Visible after answer) */}
                <section className="mt-8 p-5 rounded-2xl bg-primary/5 dark:bg-primary/10 border border-primary/20 space-y-4">
                    <div className="flex items-center gap-2 text-primary">
                        <span className="material-symbols-outlined">psychology</span>
                        <h3 className="font-bold text-sm uppercase tracking-wider">AI Explanation</h3>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                        While <span className="font-semibold text-slate-900 dark:text-white">Transformers</span> are powerful for many tasks, <span className="font-semibold text-slate-900 dark:text-white">LSTMs</span> are traditionally cited for their ability to handle sequences by maintaining a &quot;cell state.&quot; However, in modern support bots, Transformers have largely taken over due to their parallel processing capabilities. LSTMs specifically use gates to decide what information to keep or discard over time.
                    </p>
                    <div className="pt-2 border-t border-primary/10 space-y-3">
                        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">RELEVANT LEARNING MATERIALS</p>
                        <div className="space-y-2">
                            <Link href="#" className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary transition-colors">
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-primary">article</span>
                                    <span className="text-sm font-medium">Understanding RNNs and LSTMs</span>
                                </div>
                                <span className="material-symbols-outlined text-slate-400 text-sm">open_in_new</span>
                            </Link>
                            <Link href="#" className="flex items-center justify-between p-3 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary transition-colors">
                                <div className="flex items-center gap-3">
                                    <span className="material-symbols-outlined text-primary">play_circle</span>
                                    <span className="text-sm font-medium">Video: Sequence Models for NLP</span>
                                </div>
                                <span className="material-symbols-outlined text-slate-400 text-sm">open_in_new</span>
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            {/* Bottom Action Button */}
            <footer className="p-6 bg-background-light dark:bg-background-dark border-t border-slate-200 dark:border-slate-800 sticky bottom-0">
                <button className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-[0.98]">
                    Next Question
                    <span className="material-symbols-outlined">arrow_forward</span>
                </button>
            </footer>
        </div>
    );
}
