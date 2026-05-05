import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Intentionally avoiding `@vitejs/plugin-react-swc` here because it requires a native SWC binary.
  // Vite's built-in esbuild pipeline is sufficient for this JSX-only project.
  esbuild: {
    jsx: 'automatic',
  },
})
