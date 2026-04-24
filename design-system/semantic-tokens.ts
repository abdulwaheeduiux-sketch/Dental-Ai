export const semanticTokens = {
  color: {
    background: "#f9fafb",
    surface: "#ffffff",
    card: "#ffffff",
    textPrimary: "#101828",
    textSecondary: "#475467",
    border: "#e4e7ec",
    primary: "#0058bd",
    secondary: "#66bb99",
    accent: "#7a5af8",
    success: "#12b76a",
    warning: "#f79009",
    danger: "#f04438"
  },
  typography: {
    display: { family: "Public Sans", size: 60, lineHeight: 72, weight: 700 },
    heading: { family: "Public Sans", size: 36, lineHeight: 44, weight: 600 },
    body: { family: "Public Sans", size: 16, lineHeight: 24, weight: 400 },
    caption: { family: "Public Sans", size: 12, lineHeight: 18, weight: 500 },
    button: { family: "Public Sans", size: 14, lineHeight: 20, weight: 600 }
  }
} as const;

export type SemanticTokens = typeof semanticTokens;
