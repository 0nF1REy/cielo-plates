import { defineConfig } from "vite";
import dns from "node:dns";
import { resolve } from 'path'; 

dns.setDefaultResultOrder("verbatim");

export default defineConfig({
  server: {
    allowedHosts: true,
  },
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'), 
        recipe: resolve(__dirname, 'recipe.html')  
      },
    },
  },
});