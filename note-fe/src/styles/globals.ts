import { createGlobalStyle } from "styled-components";

export const theme = {
  colors: {
    primary: "#6366f1", // Indigo 500
    secondary: "#eef2ff", // Indigo 50
    danger: "#ef4444", // Red 500
    warning: "#f59e0b", // Amber 500
    success: "#10b981", // Emerald 500
    background: "#f8fafc", // Slate 50
    surface: "#ffffff",
    text: "#0f172a", // Slate 900
    textSecondary: "#64748b", // Slate 500
    border: "#e2e8f0", // Slate 200
    error: "#ef4444",
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "16px",
    lg: "24px",
    xl: "32px",
  },
  borderRadius: "12px",
  boxShadow: "0 4px 20px -2px rgba(0, 0, 0, 0.05)",
  transition: "all 0.25s cubic-bezier(0.4, 0, 0.2, 1)",
};

const GlobalStyle = createGlobalStyle`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html, body, #root {
    width: 100%;
    height: 100%;
  }

  body {
    font-family: 'Outfit', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
      'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
      sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background-color: ${theme.colors.background};
    color: ${theme.colors.text};
  }

  code {
    font-family: source-code-pro, Menlo, Monaco, Consolas, 'Courier New',
      monospace;
  }

  button {
    cursor: pointer;
    border: none;
    font-family: inherit;
    font-size: inherit;
  }

  input, textarea {
    font-family: inherit;
    font-size: inherit;
  }

  a {
    color: ${theme.colors.primary};
    text-decoration: none;
    transition: ${theme.transition};

    &:hover {
      text-decoration: underline;
    }
  }

  .material-symbols-outlined {
    font-family: 'Material Symbols Outlined', sans-serif !important;
    font-variation-settings: 'FILL' 0, 'wght' 200, 'GRAD' 0, 'opsz' 24;
    font-feature-settings: 'liga';
    -webkit-font-feature-settings: 'liga';
    vertical-align: middle;
    line-height: 1;
    text-transform: none;
    letter-spacing: normal;
    white-space: nowrap;
    word-wrap: normal;
    direction: ltr;
  }
`;

export default GlobalStyle;
