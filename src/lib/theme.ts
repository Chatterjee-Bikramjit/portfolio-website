export const THEME_STORAGE_KEY = "bc-theme";

/**
 * Runs before first paint (inlined in <head>) so the correct theme is applied without a flash.
 * Priority: saved choice in localStorage → system preference.
 */
export const themeInitScript = `(function(){try{var s=localStorage.getItem('${THEME_STORAGE_KEY}');var d=s?s==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;var e=document.documentElement;e.classList.toggle('dark',d);e.style.colorScheme=d?'dark':'light';}catch(_){}})();`;
