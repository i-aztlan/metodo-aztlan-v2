module.exports = {
  env: {
    browser: true,
    es2021: true,
  },
  extends: [
    "eslint:recommended",
    "plugin:react/recommended",
    "plugin:react-hooks/recommended",
  ],
  parserOptions: {
    ecmaFeatures: {
      jsx: true,
    },
    ecmaVersion: 2021,
    sourceType: "module",
  },
  plugins: ["react"],
  rules: {
    // reglas básicas, las podés ajustar
    "react/prop-types": "off", // si usás TS o no querés prop-types
    "no-unused-vars": ["warn", { argsIgnorePattern: "^_" }],
    "react/react-in-jsx-scope": "off", // React 17+ no necesita importar React en cada archivo
    indent: ["error", 2],
    quotes: ["error", "double"],
    semi: ["error", "always"],
    "no-console": "warn",
  },
  settings: {
    react: {
      version: "detect", // detecta versión de React automáticamente
    },
  },
};
