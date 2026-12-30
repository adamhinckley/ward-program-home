import { defineConfig } from "vite";
import { svelte } from "@sveltejs/vite-plugin-svelte";
import tailwindcss from "@tailwindcss/vite";

const WORD_FILE = "/downloads/sacrament-meeting-program-template.docx";

// Vite doesn't know the .docx type, so some browsers save the file under the wrong name. Send what
// vercel.json sends in production.
/** @type {import("vite").Connect.NextHandleFunction} */
const wordFileHeaders = (req, res, next) => {
  if (req.url?.split("?")[0] === WORD_FILE) {
    const type = "application/vnd.openxmlformats-officedocument.wordprocessingml.document";
    const setHeader = res.setHeader.bind(res);
    // Vite sets an empty Content-Type after this runs.
    res.setHeader = (name, value) => setHeader(name, name.toLowerCase() === "content-type" ? type : value);
    setHeader("Content-Type", type);
    setHeader("Content-Disposition", `attachment; filename="${WORD_FILE.split("/").pop()}"`);
  }
  next();
};

const wordFile = {
  name: "word-file-headers",
  configureServer: (/** @type {import("vite").ViteDevServer} */ server) => void server.middlewares.use(wordFileHeaders),
  configurePreviewServer: (/** @type {import("vite").PreviewServer} */ server) => void server.middlewares.use(wordFileHeaders),
};

// Pages are rendered to static HTML after the client build by scripts/prerender.mjs.
// https://vite.dev/config/
export default defineConfig({
  plugins: [svelte(), tailwindcss(), wordFile],
});
