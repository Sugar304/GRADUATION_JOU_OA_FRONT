export const navigateTo = (nav: string) => {
    window.location.hash = `#${nav}`;
}

export const onNavigateChange = (callback: (hash: HashChangeEvent) => void) => {
    window.addEventListener('hashchange', callback);
}

export const offNavigateChange = (callback: (event: HashChangeEvent) => void) => {
    window.removeEventListener('hashchange', callback);
}