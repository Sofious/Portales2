import { defineConfig } from "vite";
import { resolve } from "path";
import { globSync } from "glob";
import handlebars from "vite-plugin-handlebars";

import getPageContext from "./src/data/index.js";

const __dirname = import.meta.dirname;

// Todos los .html de la raiz y de src/pages se vuelven paginas
const paginas = Object.fromEntries(
    globSync(["*.html", "src/pages/**/*.html"]).map((archivo) => [
        archivo.replace(".html", ""),
        resolve(__dirname, archivo),
    ])
);

export default defineConfig({
    appType: "mpa",
    // En GitHub Pages el sitio vive en /Portales2/; en local se mantiene en la raíz.
    base: process.env.GITHUB_PAGES ? "/Portales2/" : "/",
    plugins: [
        handlebars({
            partialDirectory: resolve(__dirname, "src/components"),
            context: getPageContext,
        }),
    ],
    build: {
        rolldownOptions: {
            input: paginas,
        },
    },
});
