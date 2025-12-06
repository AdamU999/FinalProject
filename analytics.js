import { getSessions } from './storage';

export function getAnalytics() {
    const sessions = getSessions().filter(s => s.type === 'focus');
    const now = new Date();

    // Today's stats
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
    const todaySessions = sessions.filter(s => new Date(s.date).getTime() >= todayStart);
    const todayMinutes = Math.floor(todaySessions.reduce((acc, s) => acc + s.duration, 0) / 60);

    // Weekly stats (last 7 days)
    const days = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(d.getDate() - i);
        const dayStr = d.toLocaleDateString('en-US', { weekday: 'short' });
        const dayStart = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
        const dayEnd = dayStart + 86400000;

        const daySessions = sessions.filter(s => {
            const t = new Date(s.date).getTime();
            return t >= dayStart && t < dayEnd;
        });

        const minutes = Math.floor(daySessions.reduce((acc, s) => acc + s.duration, 0) / 60);
        days.push({ name: dayStr, minutes });
    }

    return {
        todayMinutes,
        totalSessions: sessions.length,
        weeklyData: days
    };
}
