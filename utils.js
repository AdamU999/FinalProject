export function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export const MODES = {
    FOCUS: { id: 'focus', label: 'Focus', time: 25 * 60 }, // 25 mins
    SHORT_BREAK: { id: 'shortBreak', label: 'Short Break', time: 5 * 60 }, // 5 mins
    LONG_BREAK: { id: 'longBreak', label: 'Long Break', time: 15 * 60 }, // 15 mins
};
