export const triggerError = (msg: string) => window.dispatchEvent(new CustomEvent('global-error', { detail: msg }));
