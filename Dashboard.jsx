import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { getAnalytics } from '../lib/analytics';
import { Clock, CheckCircle } from 'lucide-react';

export default function Dashboard() {
    // Use useMemo so it re-calcs on render (could improve by passing data or using context/hooks)
    // For now, it will refresh when component mounts.
    const { todayMinutes, totalSessions, weeklyData } = useMemo(() => getAnalytics(), []);

    return (
        <div className="w-full max-w-4xl mx-auto p-4 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {/* Stat Card 1 */}
                <div className="bg-white dark:bg-dark p-6 rounded-xl shadow-md flex items-center space-x-4">
                    <div className="p-3 bg-indigo-100 dark:bg-indigo-900 rounded-full text-primary">
                        <Clock size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Focused Today</p>
                        <h3 className="text-2xl font-bold dark:text-white">{todayMinutes} <span className="text-base font-normal">min</span></h3>
                    </div>
                </div>

                {/* Stat Card 2 */}
                <div className="bg-white dark:bg-dark p-6 rounded-xl shadow-md flex items-center space-x-4">
                    <div className="p-3 bg-emerald-100 dark:bg-emerald-900 rounded-full text-secondary">
                        <CheckCircle size={24} />
                    </div>
                    <div>
                        <p className="text-gray-500 dark:text-gray-400 text-sm">Total Sessions</p>
                        <h3 className="text-2xl font-bold dark:text-white">{totalSessions}</h3>
                    </div>
                </div>
            </div>

            <div className="bg-white dark:bg-dark p-6 rounded-xl shadow-md">
                <h3 className="text-lg font-bold mb-6 dark:text-white">Weekly Focus Activity</h3>
                <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={weeklyData}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} opacity={0.1} />
                            <XAxis
                                dataKey="name"
                                tick={{ fill: '#9CA3AF' }}
                                axisLine={false}
                                tickLine={false}
                            />
                            <YAxis
                                hide
                            />
                            <Tooltip
                                cursor={{ fill: 'transparent' }}
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}
                            />
                            <Bar
                                dataKey="minutes"
                                fill="var(--color-primary)"
                                radius={[4, 4, 0, 0]}
                                barSize={40}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
}
