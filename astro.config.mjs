import { defineConfig } from "astro/config"

export default defineConfig({
    build: {
        format: "file",
    },
    server: {
        port: 4322,
        host: "127.0.0.1",
    },
})
