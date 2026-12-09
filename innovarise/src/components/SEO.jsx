
import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import seo from "../data/seo";
import company from "../data/company";

const SITE_NAME = company.name;
const SITE_URL = company.website.replace(/\/+$/, "");

const updateMeta = (attribute, key, content) => {
  let element = document.head.querySelector(
    `meta[${attribute}="${key}"]`
  );

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", content);
};

const updateCanonical = (url) => {
  let element = document.head.querySelector(
    'link[rel="canonical"]'
  );

  if (!url) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", "canonical");
    document.head.appendChild(element);
  }

  element.setAttribute("href", url);
};

const SEO = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname.replace(/\/+$/, "") || "/";

    const page = Object.hasOwn(seo, normalizedPath)
      ? seo[normalizedPath]
      : null;

    const title = page
      ? normalizedPath === "/"
        ? `${SITE_NAME} | ${page.title}`
        : `${page.title} | ${SITE_NAME}`
      : `Page Not Found | ${SITE_NAME}`;

    const description =
      page?.description ||
      "The requested page could not be found.";

    const canonicalUrl =
      `${SITE_URL}${normalizedPath}`;

    const imageUrl = new URL(
      company.ogImage,
      SITE_URL
    ).href;

    // Browser title
    document.title = title;

    // Primary SEO
    updateMeta("name", "description", description);

    updateMeta(
      "name",
      "robots",
      page ? "index, follow" : "noindex, follow"
    );

    updateMeta("name", "author", SITE_NAME);

    // Canonical URL
    updateCanonical(page ? canonicalUrl : null);

    // Open Graph
    updateMeta("property", "og:type", "website");
    updateMeta("property", "og:site_name", SITE_NAME);
    updateMeta("property", "og:title", title);
    updateMeta("property", "og:description", description);
    updateMeta("property", "og:url", canonicalUrl);
    updateMeta("property", "og:image", imageUrl);
    updateMeta("property", "og:image:width", "1200");
    updateMeta("property", "og:image:height", "630");
    updateMeta("property", "og:image:alt", SITE_NAME);

    // Twitter / X
    updateMeta("name", "twitter:card", "summary_large_image");
    updateMeta("name", "twitter:title", title);
    updateMeta("name", "twitter:description", description);
    updateMeta("name", "twitter:image", imageUrl);
    updateMeta("name", "twitter:image:alt", SITE_NAME);

  }, [pathname]);

  return null;
};

export default SEO;
