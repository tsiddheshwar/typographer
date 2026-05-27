export type ThemeMode = "light" | "dark" | "system";

export type ThemeName = "light" | "dark";

export interface ThemeTokens {
  text: string;
  muted: string;
  red: string;
  orange: string;
  yellow: string;
  green: string;
  blue: string;
  purple: string;
}

export interface TypographyScale {
  xs: string;
  sm: string;
  md: string;
  lg: string;
  xl: string;
  x2l: string;
}

export interface TypographerOptions {
  theme?: ThemeMode;
  autoApply?: boolean;
  classPrefix?: string;
  baseFontSize?: string;
  baseLineHeight?: string;
}

export interface TypographerController {
  getTheme(): ThemeName;
  setTheme(nextTheme: ThemeMode): ThemeName;
  refresh(): ThemeName;
  destroy(): void;
}

const LIGHT_TOKENS: ThemeTokens = {
  text: "#111827",
  muted: "#6b7280",
  red: "#dc2626",
  orange: "#ea580c",
  yellow: "#ca8a04",
  green: "#15803d",
  blue: "#1d4ed8",
  purple: "#7e22ce"
};

const DARK_TOKENS: ThemeTokens = {
  text: "#e5e7eb",
  muted: "#9ca3af",
  red: "#f87171",
  orange: "#fb923c",
  yellow: "#facc15",
  green: "#4ade80",
  blue: "#60a5fa",
  purple: "#c084fc"
};

const SCALE: TypographyScale = {
  xs: "0.75rem",
  sm: "0.875rem",
  md: "1rem",
  lg: "1.125rem",
  xl: "1.25rem",
  x2l: "1.5rem"
};

const STYLE_ID = "typographer-style";

let activeController: TypographerController | null = null;

function hasWindow(): boolean {
  return typeof window !== "undefined" && typeof document !== "undefined";
}

function detectSystemTheme(): ThemeName {
  if (!hasWindow() || typeof window.matchMedia !== "function") {
    return "light";
  }

  try {
    return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  } catch {
    return "light";
  }
}

function resolveTheme(mode: ThemeMode): ThemeName {
  return mode === "system" ? detectSystemTheme() : mode;
}

function cssFor(prefix: string, baseFontSize: string, baseLineHeight: string): string {
  const c = (name: string) => `--typo-color-${name}`;

  return `
:root {
  --typo-font-size-xs: ${SCALE.xs};
  --typo-font-size-sm: ${SCALE.sm};
  --typo-font-size-md: ${SCALE.md};
  --typo-font-size-lg: ${SCALE.lg};
  --typo-font-size-xl: ${SCALE.xl};
  --typo-font-size-2xl: ${SCALE.x2l};
}

html[data-typographer-theme="light"] {
  ${c("text")}: ${LIGHT_TOKENS.text};
  ${c("muted")}: ${LIGHT_TOKENS.muted};
  ${c("red")}: ${LIGHT_TOKENS.red};
  ${c("orange")}: ${LIGHT_TOKENS.orange};
  ${c("yellow")}: ${LIGHT_TOKENS.yellow};
  ${c("green")}: ${LIGHT_TOKENS.green};
  ${c("blue")}: ${LIGHT_TOKENS.blue};
  ${c("purple")}: ${LIGHT_TOKENS.purple};
}

html[data-typographer-theme="dark"] {
  ${c("text")}: ${DARK_TOKENS.text};
  ${c("muted")}: ${DARK_TOKENS.muted};
  ${c("red")}: ${DARK_TOKENS.red};
  ${c("orange")}: ${DARK_TOKENS.orange};
  ${c("yellow")}: ${DARK_TOKENS.yellow};
  ${c("green")}: ${DARK_TOKENS.green};
  ${c("blue")}: ${DARK_TOKENS.blue};
  ${c("purple")}: ${DARK_TOKENS.purple};
}

body {
  color: var(${c("text")});
  font-size: ${baseFontSize};
  line-height: ${baseLineHeight};
}

.${prefix}-text, .${prefix}-default {
  color: var(${c("text")});
}
.${prefix}-muted, .${prefix}-gray {
  color: var(${c("muted")});
}
.${prefix}-red, .${prefix}-danger {
  color: var(${c("red")});
}
.${prefix}-orange, .${prefix}-warning {
  color: var(${c("orange")});
}
.${prefix}-yellow, .${prefix}-caution {
  color: var(${c("yellow")});
}
.${prefix}-green, .${prefix}-success {
  color: var(${c("green")});
}
.${prefix}-blue, .${prefix}-info {
  color: var(${c("blue")});
}
.${prefix}-purple, .${prefix}-accent {
  color: var(${c("purple")});
}

.${prefix}-xs { font-size: var(--typo-font-size-xs); }
.${prefix}-sm { font-size: var(--typo-font-size-sm); }
.${prefix}-md { font-size: var(--typo-font-size-md); }
.${prefix}-lg { font-size: var(--typo-font-size-lg); }
.${prefix}-xl { font-size: var(--typo-font-size-xl); }
.${prefix}-2xl { font-size: var(--typo-font-size-2xl); }

.${prefix}-light { font-weight: 300; }
.${prefix}-regular { font-weight: 400; }
.${prefix}-medium { font-weight: 500; }
.${prefix}-bold { font-weight: 700; }

.${prefix}-tight { line-height: 1.2; }
.${prefix}-normal { line-height: 1.5; }
.${prefix}-relaxed { line-height: 1.8; }

.${prefix}-left { text-align: left; }
.${prefix}-center { text-align: center; }
.${prefix}-right { text-align: right; }
.${prefix}-justify { text-align: justify; }

.${prefix}-wrap { white-space: normal; }
.${prefix}-nowrap { white-space: nowrap; }
.${prefix}-truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.${prefix}-balance {
  text-wrap: balance;
  overflow-wrap: anywhere;
}

.${prefix}-stack > * + * {
  margin-top: 0.5em;
}

.${prefix}-flow > * + * {
  margin-top: 1em;
}
`;
}

function ensureStyle(cssText: string): void {
  const existing = document.getElementById(STYLE_ID);
  if (existing) {
    existing.textContent = cssText;
    return;
  }

  const style = document.createElement("style");
  style.id = STYLE_ID;
  style.textContent = cssText;
  document.head.appendChild(style);
}

export function getThemeTokens(theme: ThemeMode = "system"): ThemeTokens {
  return resolveTheme(theme) === "dark" ? { ...DARK_TOKENS } : { ...LIGHT_TOKENS };
}

export function getTypographyScale(): TypographyScale {
  return { ...SCALE };
}

export function typographer(options: TypographerOptions = {}): TypographerController {
  if (!hasWindow()) {
    return {
      getTheme: () => "light",
      setTheme: () => "light",
      refresh: () => "light",
      destroy: () => {
        return;
      }
    };
  }

  if (activeController) {
    activeController.destroy();
  }

  const {
    theme = "system",
    autoApply = true,
    classPrefix = "t",
    baseFontSize = "16px",
    baseLineHeight = "1.5"
  } = options;

  let mode: ThemeMode = theme;
  let currentTheme: ThemeName = resolveTheme(mode);

  const applyTheme = (): ThemeName => {
    currentTheme = resolveTheme(mode);
    if (autoApply) {
      document.documentElement.setAttribute("data-typographer-theme", currentTheme);
    }

    return currentTheme;
  };

  const cssText = cssFor(classPrefix, baseFontSize, baseLineHeight);
  ensureStyle(cssText);
  applyTheme();

  const media = typeof window.matchMedia === "function"
    ? window.matchMedia("(prefers-color-scheme: dark)")
    : null;

  const onSystemThemeChange = () => {
    if (mode === "system") {
      applyTheme();
    }
  };

  if (media) {
    if (typeof media.addEventListener === "function") {
      media.addEventListener("change", onSystemThemeChange);
    } else if (typeof media.addListener === "function") {
      media.addListener(onSystemThemeChange);
    }
  }

  const controller: TypographerController = {
    getTheme: () => currentTheme,
    setTheme: (nextTheme: ThemeMode) => {
      mode = nextTheme;
      return applyTheme();
    },
    refresh: () => applyTheme(),
    destroy: () => {
      if (media) {
        if (typeof media.removeEventListener === "function") {
          media.removeEventListener("change", onSystemThemeChange);
        } else if (typeof media.removeListener === "function") {
          media.removeListener(onSystemThemeChange);
        }
      }

      if (activeController === controller) {
        activeController = null;
      }
    }
  };

  activeController = controller;
  return controller;
}

export default typographer;
