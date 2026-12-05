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
