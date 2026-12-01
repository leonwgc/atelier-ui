/// <reference types="vite/client" />

declare module '*?example' {
  const source: string;
  export default source;
}

declare const __ATELIER_STATS__: { modules: number; typedPercent: number; themeVariables: number };
