const SESSION_KEY = 'study_sessions';

export function getSessions() {
    const data = localStorage.getItem(SESSION_KEY);
    return data ? JSON.parse(data) : [];
}

export function saveSession(session) {
    const sessions = getSessions();
    sessions.push(session);
    localStorage.setItem(SESSION_KEY, JSON.stringify(sessions));
}

export function clearSessions() {
    localStorage.removeItem(SESSION_KEY);
}
