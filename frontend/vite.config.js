import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import babel from '@rolldown/plugin-babel';
import dotenv from 'dotenv';
import { defineConfig, loadEnv } from 'vite';

dotenv.config();

// https://vite.dev/config/
export default ({ mode }) => { 
	process.env = { ...process.env, ...loadEnv(mode, process.cwd()) }; 

	return defineConfig({
	  plugins: [
		react(),
		babel({ presets: [reactCompilerPreset()] })
	  ],
	  server: {
		port: `${process.env.FRONTEND_PORT}`,
		proxy: {
		  "/api": {
			target: `${process.env.VITE_BACKEND_URL}`,
			changeOrigin: true,
			secure: false,
		  },
		},
	  },

	  test: {
		environment: "jsdom",
		globals: true,
		setupFiles: "./src/tests/setup.js"
	  }
	});
}
