'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { QuizCard, type QuizOption } from '@/components/ui/QuizCard';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

export default function ComponentsDemo() {
    const [progress, setProgress] = useState(45);
    const [selectedOption, setSelectedOption] = useState<string | undefined>();
    const [showFeedback, setShowFeedback] = useState(false);

    const quizOptions: QuizOption[] = [
        { id: '1', text: 'FastAPI is a Python web framework' },
        { id: '2', text: 'FastAPI is a JavaScript library' },
        { id: '3', text: 'FastAPI is a database' },
        { id: '4', text: 'FastAPI is a CSS framework' },
    ];

    const handleSubmitQuiz = () => {
        setShowFeedback(true);
    };

    const handleResetQuiz = () => {
        setSelectedOption(undefined);
        setShowFeedback(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 dark:from-gray-950 dark:via-blue-950 dark:to-indigo-950 py-16 px-4">
            <div className="max-w-7xl mx-auto space-y-16">
                {/* Header */}
                <div className="text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <div className="inline-block">
                        <h1 className="text-6xl md:text-7xl font-black bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
                            AI Learning Platform
                        </h1>
                        <div className="h-1.5 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full"></div>
                    </div>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto font-medium">
                        Modern, accessible components built with <span className="font-bold text-blue-600">pure Tailwind CSS</span>
                    </p>
                </div>

                {/* Buttons Section */}
                <Card variant="elevated" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                    <div className="border-b border-gray-100 dark:border-gray-800 pb-6">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                            Buttons
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            Interactive buttons with smooth animations and multiple variants
                        </p>
                    </div>

                    <div className="space-y-8">
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Variants</h3>
                            <div className="flex flex-wrap gap-4">
                                <Button variant="primary">Primary Button</Button>
                                <Button variant="secondary">Secondary Button</Button>
                                <Button variant="ghost">Ghost Button</Button>
                                <Button variant="success">Success Button</Button>
                                <Button variant="error">Error Button</Button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Sizes</h3>
                            <div className="flex flex-wrap gap-4 items-center">
                                <Button size="sm">Small</Button>
                                <Button size="md">Medium</Button>
                                <Button size="lg">Large</Button>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">States</h3>
                            <div className="flex flex-wrap gap-4">
                                <Button isLoading>Loading</Button>
                                <Button disabled>Disabled</Button>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Progress Bars Section */}
                <Card variant="elevated" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                    <div className="border-b border-gray-100 dark:border-gray-800 pb-6">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                            Progress Bars
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            Animated progress indicators with smooth transitions
                        </p>
                    </div>

                    <div className="space-y-8">
                        <div className="space-y-4">
                            <div className="flex gap-4">
                                <Button size="sm" onClick={() => setProgress(Math.max(0, progress - 10))}>
                                    -10%
                                </Button>
                                <Button size="sm" onClick={() => setProgress(Math.min(100, progress + 10))}>
                                    +10%
                                </Button>
                            </div>
                            <ProgressBar value={progress} label="Learning Progress" variant="primary" size="lg" />
                        </div>

                        <div className="grid gap-6">
                            <ProgressBar value={85} label="JavaScript Mastery" variant="success" size="lg" />
                            <ProgressBar value={65} label="Python Skills" variant="primary" size="md" />
                            <ProgressBar value={40} label="Compliance Training" variant="warning" size="md" />
                        </div>
                    </div>
                </Card>

                {/* Quiz Card Section */}
                <Card variant="elevated" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                    <div className="border-b border-gray-100 dark:border-gray-800 pb-6">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                            Quiz Card
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            Interactive quiz component with instant feedback
                        </p>
                    </div>

                    <QuizCard
                        question="What is FastAPI?"
                        options={quizOptions}
                        selectedOption={selectedOption}
                        correctOption="1"
                        onSelectOption={setSelectedOption}
                        showFeedback={showFeedback}
                        questionNumber={1}
                    />

                    <div className="flex gap-4">
                        {!showFeedback && (
                            <Button
                                onClick={handleSubmitQuiz}
                                disabled={!selectedOption}
                                variant="primary"
                                size="lg"
                            >
                                Submit Answer
                            </Button>
                        )}
                        {showFeedback && (
                            <Button onClick={handleResetQuiz} variant="secondary" size="lg">
                                Try Again
                            </Button>
                        )}
                    </div>
                </Card>

                {/* Badges Section */}
                <Card variant="elevated" className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-[400ms]">
                    <div className="border-b border-gray-100 dark:border-gray-800 pb-6">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                            Badges
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            Status indicators and labels with vibrant colors
                        </p>
                    </div>

                    <div className="space-y-6">
                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Variants</h3>
                            <div className="flex flex-wrap gap-3">
                                <Badge variant="primary">Primary</Badge>
                                <Badge variant="secondary">Secondary</Badge>
                                <Badge variant="success">Success</Badge>
                                <Badge variant="warning">Warning</Badge>
                                <Badge variant="error">Error</Badge>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Sizes</h3>
                            <div className="flex flex-wrap gap-3 items-center">
                                <Badge size="sm">Small</Badge>
                                <Badge size="md">Medium</Badge>
                                <Badge size="lg">Large</Badge>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Use Cases</h3>
                            <div className="flex flex-wrap gap-3">
                                <Badge variant="success">Completed</Badge>
                                <Badge variant="warning">In Progress</Badge>
                                <Badge variant="error">Overdue</Badge>
                                <Badge variant="primary">New</Badge>
                            </div>
                        </div>
                    </div>
                </Card>

                {/* Cards Section */}
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500">
                    <div className="text-center">
                        <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                            Card Variants
                        </h2>
                        <p className="text-gray-600 dark:text-gray-400">
                            Different elevation levels for visual hierarchy
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <Card variant="default" hover className="space-y-3">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                                1
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                                Default Card
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Standard card with subtle shadow and border
                            </p>
                        </Card>

                        <Card variant="elevated" hover className="space-y-3">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                                2
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                                Elevated Card
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Enhanced shadow for more prominence
                            </p>
                        </Card>

                        <Card variant="outlined" hover className="space-y-3">
                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                                3
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100">
                                Outlined Card
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                                Transparent background with border
                            </p>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
