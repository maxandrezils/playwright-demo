import { createReadStream, existsSync, statSync } from "node:fs"
import { createServer } from "node:http"
import { extname, join, normalize } from "node:path"

const port = Number(process.argv[2] ?? process.env.PORT ?? 4322)
const root = join(process.cwd(), "dist")

const types = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".svg": "image/svg+xml",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".ico": "image/x-icon",
}

createServer((request, response) => {
    const url = new URL(request.url ?? "/", `http://127.0.0.1:${port}`)
    let pathname = decodeURIComponent(url.pathname)
    if (pathname === "/") pathname = "/index.html"

    const filePath = normalize(join(root, pathname))
    if (!filePath.startsWith(root)) {
        response.writeHead(403)
        response.end("Forbidden")
        return
    }

    let target = filePath
    if (existsSync(target) && statSync(target).isDirectory()) {
        target = join(target, "index.html")
    }
    if (!existsSync(target)) {
        response.writeHead(404, { "Content-Type": "text/plain" })
        response.end("Not found")
        return
    }

    response.writeHead(200, {
        "Content-Type": types[extname(target)] ?? "application/octet-stream",
    })
    createReadStream(target).pipe(response)
}).listen(port, "127.0.0.1", () => {
    console.log(`Static server running at http://127.0.0.1:${port}`)
})
