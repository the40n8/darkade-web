import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');

  // Hosts allowed to reach the dev server through a tunnel (e.g. for remote
  // accessibility testing). Comma-separated, read from the gitignored .env so
  // private tunnel domains never get committed. A leading dot matches subdomains.
  const tunnelHosts = (env.ALLOWED_TUNNEL_HOSTS ?? '')
    .split(',')
    .map((h) => h.trim())
    .filter(Boolean);

  return {
    server: {
      allowedHosts: ['.trycloudflare.com', ...tunnelHosts]
    },
    plugins: [
      sveltekit({
        compilerOptions: {
          // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
          runes: ({ filename }) =>
            filename.split(/[/\\]/).includes('node_modules') ? undefined : true
        },
        adapter: adapter(),
        typescript: {
          config: (config) => ({
            ...config,
            include: [...config.include, '../drizzle.config.ts']
          })
        }
      })
    ]
  };
});
