# Easylight Power Solutions: deploy on Cloudflare Pages
Upload this folder as-is (build command: none, output directory: `/`).
1. Replace `https://YOUR-DOMAIN.com` in all .html files, sitemap.xml and robots.txt with your real domain (find and replace).
2. Edit `js/config.js`: contact form endpoint, AI endpoint, WhatsApp number.
3. AI Lighting Designer: needs a Supabase Edge Function (vision, research and image APIs, keys stored as server secrets). Until `aiEndpoint` is set, the page shows a setup message and generates nothing.
