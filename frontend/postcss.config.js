/**
 * PostCSS config (ESM) to be compatible with package.json { "type": "module" }
 */
export default {
  plugins: {
    "@tailwindcss/postcss": {},
    autoprefixer: {},
  },
}
