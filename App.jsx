import { useState } from 'react';
import Timer from './components/Timer';
import Dashboard from './components/Dashboard';

function App() {
    const [activeTab, setActiveTab] = useState('timer');

    return (
        <div className="min-h-screen bg-light dark:bg-dark flex flex-col items-center py-12 px-4 transition-colors">
            <header className="mb-8 text-center">
                <h1 className="text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary mb-2">
                    Focus Flow
                </h1>
                <p className="text-gray-500 dark:text-gray-400">
                    Stay productive, one session at a time.
                </p>
            </header>

            {/* Tabs */}
            <div className="bg-white dark:bg-gray-800 p-1 rounded-lg shadow-sm mb-8 inline-flex">
                {['timer', 'stats'].map((tab) => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`px-6 py-2 rounded-md text-sm font-medium transition-all capitalize ${activeTab === tab
                            ? 'bg-primary text-white shadow-sm'
                            : 'text-gray-500 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200'
                            }`}
                    >
                        {tab}
                    </button>
                ))}
            </div>

            <main className="w-full max-w-4xl flex flex-col gap-8">
                <div className={activeTab === 'timer' ? 'block' : 'hidden'}>
                    <Timer />
                </div>
                <div className={activeTab === 'stats' ? 'block' : 'hidden'}>
                    <Dashboard />
                </div>
            </main>
        </div>
    );
}

export default App;
