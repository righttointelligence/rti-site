import { ROUTE_META, SITE_ORIGIN } from "../src/data/pageMeta.ts";

const template = await Bun.file("dist/index.html").text();
for (const { path, title, description, ogImage, ogImageAlt } of ROUTE_META) {
  const values = new Map(Object.entries({ description, "og:title": title, "og:description": description,
    "og:url": SITE_ORIGIN + path, "og:image": ogImage, "og:image:alt": ogImageAlt,
    "twitter:title": title, "twitter:description": description, "twitter:image": ogImage }));
  const html = new HTMLRewriter()
    .on("head > title", { element(el) { el.setInnerContent(Bun.escapeHTML(title), { html: true }); } })
    .on("head > meta", { element(el) {
      const key = el.getAttribute("property") ?? el.getAttribute("name");
      if (key && values.has(key)) el.setAttribute("content", Bun.escapeHTML(values.get(key)!));
    } })
    .transform(template);
  await Bun.write(`dist${path}.html`, html);
  console.log(`Wrote ${path}.html`);
}
