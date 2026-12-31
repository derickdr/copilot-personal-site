import { existsSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const hasCustomDomain = existsSync(new URL("./CNAME", import.meta.url));

export default defineConfig({
  base: process.env.GITHUB_ACTIONS === "true" && !hasCustomDomain
    ? "/copilot-personal-site/"
    : "/",
  plugins: [react()],
});
