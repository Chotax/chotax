const SITE_URL = "https://chotax.techlegend4life.workers.dev";
const CASE_PATH = "/projects/dramaxhub";
const REPOSITORIES_PATH = "/api/repositories";
const GITHUB_REPOSITORIES_URL =
  "https://api.github.com/users/Chotax/repos?per_page=100&sort=updated";
const PROJECT_WEBSITES = {
  "chotax-api-automation": "https://chotax-api-automation.techlegend4life.workers.dev/",
  "chotax-enterprise-operations": "https://chotax-enterprise-operations.techlegend4life.workers.dev/",
  "chotax-market-intelligence": "https://chotax-market-intelligence.techlegend4life.workers.dev/",
};
const PROJECT_GALLERIES = {
  "chotax-api-automation": [
    { src: "/projects/chotax-api-automation-desktop.webp", alt: "CHOTAX API Automation workspace entry screen on desktop", label: "Desktop view" },
    { src: "/projects/chotax-api-automation-mobile.webp", alt: "CHOTAX API Automation workspace entry screen on a mobile screen", label: "Mobile view" },
  ],
  "chotax-enterprise-operations": [
    { src: "/projects/chotax-enterprise-operations-desktop.webp", alt: "CHOTAX Enterprise Operations workspace entry screen on desktop", label: "Desktop view" },
    { src: "/projects/chotax-enterprise-operations-mobile.webp", alt: "CHOTAX Enterprise Operations workspace entry screen on a mobile screen", label: "Mobile view" },
  ],
  "chotax-market-intelligence": [
    { src: "/projects/chotax-market-intelligence-desktop.webp", alt: "CHOTAX Market Intelligence dashboard on desktop", label: "Desktop view" },
    { src: "/projects/chotax-market-intelligence-mobile.webp", alt: "CHOTAX Market Intelligence dashboard on a mobile screen", label: "Mobile view" },
  ],
};
const KNOWN_PUBLIC_REPOSITORIES = [
  {
    id: 1483742048,
    name: "chotax-api-automation",
    htmlUrl: "https://github.com/Chotax/chotax-api-automation",
    description: null,
    homepage: PROJECT_WEBSITES["chotax-api-automation"],
    language: "TypeScript",
    topics: [],
    gallery: PROJECT_GALLERIES["chotax-api-automation"],
  },
  {
    id: 1483585686,
    name: "chotax-enterprise-operations",
    htmlUrl: "https://github.com/Chotax/chotax-enterprise-operations",
    description: null,
    homepage: PROJECT_WEBSITES["chotax-enterprise-operations"],
    language: "TypeScript",
    topics: [],
    gallery: PROJECT_GALLERIES["chotax-enterprise-operations"],
  },
  {
    id: 1483558593,
    name: "chotax-market-intelligence",
    htmlUrl: "https://github.com/Chotax/chotax-market-intelligence",
    description:
      "Transparent monthly market analysis using React, TypeScript, Cloudflare Workers, D1, and queued provider ingestion.",
    homepage: PROJECT_WEBSITES["chotax-market-intelligence"],
    language: "TypeScript",
    topics: [],
    gallery: PROJECT_GALLERIES["chotax-market-intelligence"],
  },
];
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

    if (pathname === REPOSITORIES_PATH) {
      if (request.method !== "GET") {
        return new Response("Method not allowed.", {
          status: 405,
          headers: { Allow: "GET" },
        });
      }

      const cache = caches.default;
      const cacheKey = new Request(`${url.origin}${REPOSITORIES_PATH}?schema=3`);
      const cachedResponse = await cache.match(cacheKey);
      if (cachedResponse) return cachedResponse;

      const githubResponse = await fetch(GITHUB_REPOSITORIES_URL, {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "CHOTAX-portfolio",
        },
      });

      let repositories;
      let isStale = false;
      if (!githubResponse.ok) {
        repositories = KNOWN_PUBLIC_REPOSITORIES;
        isStale = true;
      } else {
        const githubRepositories = await githubResponse.json();
        if (!Array.isArray(githubRepositories)) {
          return new Response("GitHub API returned an invalid repository list.", {
            status: 502,
          });
        }

        repositories = githubRepositories
          .filter((repository) =>
            !repository.fork &&
            !repository.archived &&
            repository.name.toLowerCase() !== "chotax" &&
            repository.name.toLowerCase() !== "dramaxhub-frontend"
          )
          .map((repository) => {
            let homepage = null;
            if (typeof repository.homepage === "string" && repository.homepage.trim()) {
              try {
                const parsedHomepage = new URL(repository.homepage);
                if (parsedHomepage.protocol === "https:" || parsedHomepage.protocol === "http:") {
                  homepage = parsedHomepage.href;
                }
              } catch {
                homepage = null;
              }
            }

            return {
              id: repository.id,
              name: repository.name,
              htmlUrl: repository.html_url,
              description: repository.description,
              homepage: homepage || PROJECT_WEBSITES[repository.name.toLowerCase()] || null,
              language: repository.language,
              topics: repository.topics,
              gallery: PROJECT_GALLERIES[repository.name.toLowerCase()],
            };
          });
      }

      const response = new Response(JSON.stringify(repositories), {
        headers: {
          "Cache-Control": `public, max-age=${isStale ? 900 : 3600}`,
          "Content-Type": "application/json; charset=utf-8",
          "X-Repository-Feed": isStale ? "stale" : "live",
        },
      });
      await cache.put(cacheKey, response.clone());
      return response;
    }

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
