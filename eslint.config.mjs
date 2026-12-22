import { defineConfig } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  {
    files: ["**/*.{ts,tsx}"],
    extends: [nextTypescript],
  },
  {
    rules: {
      "@next/next/no-img-element": "off",
    },
  },
]);
