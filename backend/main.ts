// export function add(a: number, b: number): number {
//   return a + b;
// }

// // Learn more at https://docs.deno.com/runtime/manual/examples/module_metadata#concepts
// if (import.meta.main) {
//   console.log("Add 2 + 3 =", add(2, 3));
// }

import { Hono } from "hono";

const app = new Hono();

// Example API route
app.get("/api/words", (c: { json: (arg0: { adjectives: string[]; colors: string[]; finishes: string[]; }) => any; }) => {
  return c.json({
    adjectives: ["Sparkling", "Velvet", "Electric"],
    colors: ["Crimson", "Azure", "Emerald"],
    finishes: ["Gloss", "Matte", "Shimmer"]
  });
});

// Serve static frontend files
app.get("/", async () => {
  const html = await Deno.readTextFile("../frontend/index.html");
  return new Response(html, {
    headers: { "content-type": "text/html" }
  });
});

Deno.serve(app.fetch);
