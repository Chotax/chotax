const SITE_URL = "https://chotax.techlegend4life.workers.dev";
const CASE_PATH = "/projects/dramaxhub";
const CASE_URL = `${SITE_URL}${CASE_PATH}`;
const CASE_TITLE = "DramaxHub Case Study | Samuel David Okenwa (CHOTAX)";
const CASE_DESCRIPTION =
  "See how Samuel David Okenwa (CHOTAX) built DramaxHub features including scheduled video publishing, secure admin workspaces, user profiles and caching.";
const CASE_IMAGE = `${SITE_URL}/projects/dramaxhub-ecosystem-desktop.webp`;
const CASE_IMAGE_ALT = "DramaxHub Enterprise digital ecosystem interface";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "CreativeWork",
  name: "DramaxHub Enterprise Case Study",
  url: CASE_URL,
  description: CASE_DESCRIPTION,
  image: CASE_IMAGE,
  creator: {
    "@type": "Person",
    name: "Samuel David Okenwa",
    alternateName: "CHOTAX",
    url: SITE_URL,
  },
  about: {
    "@type": "Thing",
    name: "Digital entertainment ecosystem engineering",
  },
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const pathname = url.pathname.replace(/\/+$/, "") || "/";

    if (
      request.method === "GET" &&
      (pathname === CASE_PATH || pathname === `${CASE_PATH}/index.html`)
    ) {
      const assetUrl = new URL("/", url);
      const assetRequest = new Request(assetUrl, request);
      const response = await env.ASSETS.fetch(assetRequest);

      if (!response.ok) return response;

      return new HTMLRewriter()
        .on("title", {
          element(element) {
            element.setInnerContent(CASE_TITLE);
          },
        })
        .on('meta[name="description"]', {
          element(element) {
            element.setAttribute("content", CASE_DESCRIPTION);
          },
        })
        .on('link[rel="canonical"]', {
          element(element) {
            element.setAttribute("href", CASE_URL);
          },
        })
        .on('meta[property="og:type"]', {
          element(element) {
            element.setAttribute("content", "article");
          },
        })
        .on('meta[property="og:url"]', {
          element(element) {
            element.setAttribute("content", CASE_URL);
          },
        })
        .on('meta[property="og:title"]', {
          element(element) {
            element.setAttribute("content", CASE_TITLE);
          },
        })
        .on('meta[property="og:description"]', {
          element(element) {
            element.setAttribute("content", CASE_DESCRIPTION);
          },
        })
        .on('meta[property="og:image"]', {
          element(element) {
            element.setAttribute("content", CASE_IMAGE);
          },
        })
        .on('meta[property="og:image:alt"]', {
          element(element) {
            element.setAttribute("content", CASE_IMAGE_ALT);
          },
        })
        .on('meta[name="twitter:card"]', {
          element(element) {
            element.setAttribute("content", "summary_large_image");
          },
        })
        .on('meta[name="twitter:title"]', {
          element(element) {
            element.setAttribute("content", CASE_TITLE);
          },
        })
        .on('meta[name="twitter:description"]', {
          element(element) {
            element.setAttribute("content", CASE_DESCRIPTION);
          },
        })
        .on('meta[name="twitter:image"]', {
          element(element) {
            element.setAttribute("content", CASE_IMAGE);
          },
        })
        .on('meta[name="twitter:image:alt"]', {
          element(element) {
            element.setAttribute("content", CASE_IMAGE_ALT);
          },
        })
        .on("head", {
          element(element) {
            element.append(
              `<script type="application/ld+json">${JSON.stringify(structuredData)}</script>`,
              { html: true },
            );
          },
        })
        .transform(response);
    }

    return env.ASSETS.fetch(request);
  },
};
