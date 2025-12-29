const KEY = 'user';

export function setUser(user) {
    localStorage.setItem(KEY, JSON.stringify(user));
}

export function getUser() {
    const raw = localStorage.getItem(KEY);
    return raw ? JSON.parse(raw) : null;
}

export function logout() {
    localStorage.removeItem(KEY);
}
