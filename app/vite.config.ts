import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";

// https://vite.dev/config/
export default defineConfig({
	plugins: [
		react(),
		VitePWA({
			registerType: "autoUpdate",
			manifest: {
				name: "Pedgehog",
				short_name: "Pedgehog",
				description: "Pretzel's walk and stress tracker",
				theme_color: "#0F6E56",
				background_color: "#ffffff",
				display: "standalone",
				icons: [
					{ src: "icon-192.png", sizes: "192x192", type: "image/png" },
					{ src: "icon-512.png", sizes: "512x512", type: "image/png" },
				],
			},
			workbox: { navigateFallbackDenylist: [/^\/api\//] },
		}),
	],
	server: {
		port: 5173,
		proxy: { "/api": "http://localhost:3000" },
	},
});
