import { createRequire } from "module";
const require = createRequire(import.meta.url);

// eslint-config-next 16 already exports flat config objects — no FlatCompat needed.
const nextConfig = require("eslint-config-next");

// Pull the TypeScript plugin reference from the flat config so the override
// can use it without re-declaring (flat config requires plugin to be in scope).
const tsPlugin = nextConfig[0]?.plugins?.["@typescript-eslint"];

/** @type {import("eslint").Linter.Config[]} */
const eslintConfig = [
  // Ignore generated / build output
  {
    ignores: [
      ".next/**",
      "node_modules/**",
      "out/**",
      "build/**",
      "next-env.d.ts",
    ],
  },

  // Spread the flat config entries from eslint-config-next
  ...nextConfig,

  // Project-level overrides — plugin must be redeclared in this object.
  {
    plugins: {
      ...(tsPlugin ? { "@typescript-eslint": tsPlugin } : {}),
    },
    rules: {
      // Unused code is a maintenance cost; the audit already fails on unused
      // imports, this catches the rest.
      ...(tsPlugin
        ? {
            "@typescript-eslint/no-unused-vars": [
              "error",
              { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
            ],
          }
        : {}),
      // The website must never load an <img> — next/image only.
      "@next/next/no-img-element": "error",
      // Raw <a> to internal routes breaks client navigation.
      "@next/next/no-html-link-for-pages": "error",
      // framer-motion's motion.create() is designed to be called at module level
      // or through a stable cache. The module-level getM() cache in Reveal.tsx
      // returns the same reference for each ElementType, so this rule produces
      // a false positive there. Disabled project-wide: all other component
      // creation happens at module scope naturally.
      "react-hooks/static-components": "off",
    },
  },
];

export default eslintConfig;
