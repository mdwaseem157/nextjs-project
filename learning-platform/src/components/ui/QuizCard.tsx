import * as React from 'react';

export interface QuizOption {
    id: string;
    text: string;
}

export interface QuizCardProps {
    question: string;
    options: QuizOption[];
    selectedOption?: string;
    correctOption?: string;
    onSelectOption?: (optionId: string) => void;
    showFeedback?: boolean;
    questionNumber?: number;
    className?: string;
}

export const QuizCard = React.forwardRef<HTMLDivElement, QuizCardProps>(
    (
        {
            question,
            options,
            selectedOption,
            correctOption,
            onSelectOption,
            showFeedback = false,
            questionNumber,
            className = '',
        },
        ref
    ) => {
        const getOptionStyles = (optionId: string) => {
            const baseStyles = 'w-full p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer min-h-[56px] flex items-center gap-4 group';

            if (showFeedback) {
                if (optionId === correctOption) {
                    return `${baseStyles} bg-green-50 border-green-500 text-green-900 shadow-md dark:bg-green-950 dark:text-green-100`;
                }
                if (optionId === selectedOption && optionId !== correctOption) {
                    return `${baseStyles} bg-red-50 border-red-500 text-red-900 shadow-md dark:bg-red-950 dark:text-red-100`;
                }
                return `${baseStyles} bg-gray-50 border-gray-200 opacity-60 cursor-not-allowed dark:bg-gray-800`;
            }

            if (optionId === selectedOption) {
                return `${baseStyles} bg-blue-50 border-blue-500 text-blue-900 shadow-lg scale-[1.02] dark:bg-blue-950 dark:text-blue-100`;
            }

            return `${baseStyles} bg-white border-gray-200 hover:border-blue-400 hover:bg-blue-50 hover:shadow-md hover:scale-[1.01] dark:bg-gray-800 dark:border-gray-700 dark:hover:bg-blue-950/30`;
        };

        return (
            <div
                ref={ref}
                className={`rounded-2xl p-8 shadow-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 ${className}`}
            >
                {questionNumber && (
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-blue-700 text-white text-sm font-bold mb-6 shadow-lg">
                        {questionNumber}
                    </div>
                )}

                <h3 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-8 leading-tight">
                    {question}
                </h3>

                <div className="space-y-3">
                    {options.map((option, index) => {
                        const isCorrect = showFeedback && option.id === correctOption;
                        const isWrong = showFeedback && option.id === selectedOption && option.id !== correctOption;

                        return (
                            <button
                                key={option.id}
                                onClick={() => !showFeedback && onSelectOption?.(option.id)}
                                className={getOptionStyles(option.id)}
                                disabled={showFeedback}
                                aria-label={`Option ${String.fromCharCode(65 + index)}: ${option.text}`}
                            >
                                <div className="flex-shrink-0 w-8 h-8 rounded-full border-2 border-current flex items-center justify-center text-sm font-bold bg-white/50 group-hover:bg-white/80 transition-colors">
                                    {String.fromCharCode(65 + index)}
                                </div>

                                <span className="flex-1 text-left text-base font-medium">{option.text}</span>

                                {isCorrect && (
                                    <svg className="w-6 h-6 text-green-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                    </svg>
                                )}

                                {isWrong && (
                                    <svg className="w-6 h-6 text-red-600 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                                    </svg>
                                )}
                            </button>
                        );
                    })}
                </div>

                {showFeedback && (
                    <div
                        className={`mt-6 p-5 rounded-xl border-l-4 shadow-md ${selectedOption === correctOption
                                ? 'bg-green-50 border-green-500 dark:bg-green-950'
                                : 'bg-red-50 border-red-500 dark:bg-red-950'
                            }`}
                    >
                        <p
                            className={`font-semibold text-base ${selectedOption === correctOption
                                    ? 'text-green-900 dark:text-green-100'
                                    : 'text-red-900 dark:text-red-100'
                                }`}
                        >
                            {selectedOption === correctOption
                                ? '✓ Correct! Well done!'
                                : '✗ Incorrect. The correct answer is highlighted above.'}
                        </p>
                    </div>
                )}
            </div>
        );
    }
);

QuizCard.displayName = 'QuizCard';
