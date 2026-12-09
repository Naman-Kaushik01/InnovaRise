
import { chromium } from "playwright";
import { preview } from "vite";
import fs from "node:fs/promises";
import path from "node:path";

import seo from "../src/data/seo.js";

const DIST_DIR = path.resolve("dist");

const routes = Object.keys(seo);

let server;
let browser;

async function prerender() {
  try {
    console.log("\nStarting website prerendering...\n");

    // Start the production preview server

    server = await preview({
      preview: {
        host: "127.0.0.1",
        port: 4173,
        strictPort: true,
      },
    });

    const baseUrl = "http://127.0.0.1:4173";

    // Launch Chromium

    browser = await chromium.launch({
      headless: true,
    });

    const context = await browser.newContext({
      viewport: {
        width: 1440,
        height: 900,
      },
    });

    const page = await context.newPage();

    const renderedPages = [];

    // Render every public route

    for (const route of routes) {
      console.log(`Rendering: ${route}`);

      const response = await page.goto(
        `${baseUrl}${route}`,
        {
          waitUntil: "load",
          timeout: 30000,
        }
      );

      if (!response?.ok()) {
        throw new Error(`Failed to load ${route}`);
      }

      // Wait until React has rendered the page

      await page.waitForSelector("#root main", {
        timeout: 15000,
      });

      // Wait for route-specific SEO metadata

      await page.waitForFunction(
        (description) => {
          return (
            document
              .querySelector('meta[name="description"]')
              ?.getAttribute("content") === description
          );
        },
        seo[route].description
      );

      // Extract the rendered HTML

      const html = await page.content();

      const outputPath =
        route === "/"
          ? path.join(DIST_DIR, "index.html")
          : path.join(
              DIST_DIR,
              route.slice(1),
              "index.html"
            );

      renderedPages.push({
        route,
        html,
        outputPath,
      });
    }

    // Write files only after every route has rendered

    for (const { route, html, outputPath } of renderedPages) {
      await fs.mkdir(path.dirname(outputPath), {
        recursive: true,
      });

      await fs.writeFile(outputPath, html, "utf8");

      console.log(`✓ Generated: ${route}`);
    }

    console.log(
      `\nSuccessfully prerendered ${routes.length} pages.\n`
    );

  } catch (error) {
    console.error("\nPrerendering failed:", error);

    process.exitCode = 1;

  } finally {
    if (browser) {
      await browser.close();
    }

    if (server) {
      await new Promise((resolve) => {
        server.httpServer.close(resolve);
      });
    }
  }
}

await prerender();
