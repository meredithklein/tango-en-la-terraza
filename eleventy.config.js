import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import markdownIt from "markdown-it";
import { EleventyHtmlBasePlugin } from "@11ty/eleventy";

const md = markdownIt({ html: false, linkify: false });

// Each file in src/content holds English first, then the Spanish text
// after the <!-- ESPAÑOL --> marker.
function loadPeople(folder) {
  const dir = path.join("src/content", folder);
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const { data, content } = matter(fs.readFileSync(path.join(dir, f), "utf8"));
      const [en, es] = content.split("<!-- ESPAÑOL -->");
      if (!es || !es.trim()) throw new Error(`${folder}/${f} has no Spanish text`);
      return {
        ...data,
        slug: f.replace(/\.md$/, ""),
        role: { en: data.role_en, es: data.role_es },
        bio: { en: md.render(en), es: md.render(es) },
      };
    });
}

export default function (config) {
  config.addPlugin(EleventyHtmlBasePlugin);
  config.addPassthroughCopy({ "src/assets": "assets" });
  config.addWatchTarget("src/content/");

  config.addGlobalData("artists", () => loadPeople("artists"));
  config.addGlobalData("team", () => loadPeople("team").sort((a, b) => a.order - b.order));
  config.addGlobalData("langs", ["en", "es"]);

  config.addFilter("bySlug", (list, slug) => {
    const hit = list.find((x) => x.slug === slug);
    if (!hit) throw new Error(`No artist file called ${slug}.md`);
    return hit;
  });
  // Address of a page in a given language: English at /, Spanish at /es/
  config.addFilter("inLang", (p, lang) => (lang === "es" ? "/es" + p : p));
  // Accepts a full date (2021-03-26) or just a month (2021-03)
  config.addFilter("formatDate", (iso, lang) => {
    const full = iso.length === 10;
    return new Date((full ? iso : iso + "-01") + "T12:00:00Z").toLocaleDateString(
      lang === "es" ? "es-AR" : "en-US",
      { year: "numeric", month: "long", ...(full && { day: "numeric" }), timeZone: "UTC" }
    );
  });
  // "Name & Name" reads "Name y Name" in Spanish
  config.addFilter("localName", (s, lang) => (lang === "es" ? s.replaceAll(" & ", " y ") : s));

  return {
    dir: { input: "src", output: "_site" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    templateFormats: ["njk"],
    htmlTemplateEngine: "njk",
  };
}
