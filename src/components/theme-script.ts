/** Runs before the first paint, so a saved theme never flashes. */
export const themeScript = `try{const t=localStorage.theme;if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch{}`;
