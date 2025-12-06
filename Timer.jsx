import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Lightbulb, Quote } from 'lucide-react';
import { formatTime, MODES } from '../lib/utils';
import { saveSession } from '../lib/storage';
import { fetchActivity, fetchQuote } from '../lib/api';

export default function Timer() {
    const [mode, setMode] = useState('FOCUS');
    const [timeLeft, setTimeLeft] = useState(MODES.FOCUS.time);
    const [isActive, setIsActive] = useState(false);
    const [sessionStartTime, setSessionStartTime] = useState(null);
    const [suggestion, setSuggestion] = useState(null); // { type: 'activity' | 'quote', content: string, author?: string }

    const timerRef = useRef(null);

    // Fetch motivation when entering break mode
    useEffect(() => {
        if (mode === 'SHORT_BREAK' || mode === 'LONG_BREAK') {
            loadMotivation('activity');
        } else {
            loadMotivation('quote');
        }
    }, [mode]);

    const loadMotivation = async (type) => {
        if (type === 'activity') {
            const act = await fetchActivity();
            setSuggestion({ type: 'activity', content: act });
        } else {
            const q = await fetchQuote();
            setSuggestion({ type: 'quote', content: q.text, author: q.author }); // q.text from API structure
        }
    };

    useEffect(() => {
        if (isActive && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            handleComplete();
        }

        return () => clearInterval(timerRef.current);
    }, [isActive, timeLeft]);

    const handleComplete = () => {
        setIsActive(false);
        clearInterval(timerRef.current);

        // Log session if it was a focus session
        if (mode === 'FOCUS' && sessionStartTime) {
            const duration = MODES[mode].time; // Completed full duration
            saveSession({
                id: crypto.randomUUID(),
                startTime: sessionStartTime,
                duration: duration,
                date: new Date().toISOString(),
                type: 'focus'
            });
        }

        // Switch mode suggestion or auto-switch
        if (mode === 'FOCUS') {
            switchMode('SHORT_BREAK');
        } else {
            switchMode('FOCUS');
        }

        // Play notification sound if permitted
        if ('Notification' in window && Notification.permission === 'granted') {
            new Notification("Timer Complete!", { body: `${MODES[mode].label} finished.` });
        } else if ('Notification' in window && Notification.permission !== 'denied') {
            Notification.requestPermission();
        }
    };

    const switchMode = (newModeKey) => {
        setMode(newModeKey);
        setTimeLeft(MODES[newModeKey].time);
        setIsActive(false);
        setSessionStartTime(null);
    };

    const toggleTimer = () => {
        if (!isActive) {
            setSessionStartTime(Date.now());
            if (Notification.permission === 'default') Notification.requestPermission();
        }
        setIsActive(!isActive);
    };

    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(MODES[mode].time);
        setSessionStartTime(null);
    };

    const progress = ((MODES[mode].time - timeLeft) / MODES[mode].time) * 100;

    return (
        <div className="flex flex-col items-center justify-center p-8 bg-white dark:bg-dark rounded-2xl shadow-xl w-full max-w-md mx-auto transition-colors">

            {/* Mode Selectors */}
            <div className="flex space-x-2 mb-8 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
                {Object.keys(MODES).map((key) => (
                    <button
                        key={key}
                        onClick={() => switchMode(key)}
                        className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${mode === key
                            ? 'bg-white dark:bg-gray-700 text-primary shadow-sm'
                            : 'text-gray-500 hover:text-gray-700 dark:text-gray-400'
                            }`}
                    >
                        {MODES[key].label}
                    </button>
                ))}
            </div>

            {/* Timer Display */}
            <div className="relative mb-8">
                {/* Progress Ring Background */}
                <svg className="w-64 h-64 transform -rotate-90">
                    <circle
                        cx="128"
                        cy="128"
                        r="120"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-gray-200 dark:text-gray-700"
                    />
                    <circle
                        cx="128"
                        cy="128"
                        r="120"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 120}
                        strokeDashoffset={2 * Math.PI * 120 * (1 - progress / 100)}
                        className="text-primary transition-all duration-1000 ease-linear"
                        strokeLinecap="round"
                    />
                </svg>
                <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center justify-center">
                    <span className="text-6xl font-bold font-mono text-dark dark:text-white">
                        {formatTime(timeLeft)}
                    </span>
                    <span className="text-sm text-gray-500 mt-2 uppercase tracking-wide">
                        {isActive ? 'Running' : 'Paused'}
                    </span>
                </div>
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-6 mb-8">
                <button
                    onClick={toggleTimer}
                    className="p-4 bg-primary hover:bg-indigo-700 text-white rounded-full shadow-lg transition-transform active:scale-95"
                >
                    {isActive ? <Pause size={32} /> : <Play size={32} fill="currentColor" />}
                </button>

                <button
                    onClick={resetTimer}
                    className="p-3 text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                    title="Reset"
                >
                    <RotateCcw size={24} />
                </button>
            </div>

            {/* Motivation/Suggestion Card */}
            {suggestion && (
                <div className="w-full bg-gray-50 dark:bg-gray-700 p-4 rounded-lg text-center animate-fade-in border border-gray-100 dark:border-gray-600">
                    <div className="flex justify-center mb-2 text-primary dark:text-secondary">
                        {suggestion.type === 'activity' ? <Lightbulb size={20} /> : <Quote size={20} />}
                    </div>
                    <p className="text-gray-700 dark:text-gray-200 font-medium italic">
                        "{suggestion.content}"
                    </p>
                    {suggestion.author && (
                        <p className="text-sm text-gray-500 mt-1">- {suggestion.author}</p>
                    )}
                </div>
            )}

        </div>
    );
}
