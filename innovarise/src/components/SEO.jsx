import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import seo from "../data/seo";

const SITE_NAME = "InnovaRise Technologies";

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

const SEO = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname.replace(/\/+$/, "") || "/";

    const page = seo[normalizedPath];

    const title = page
      ? normalizedPath === "/"
        ? `${SITE_NAME} | ${page.title}`
        : `${page.title} | ${SITE_NAME}`
      : `Page Not Found | ${SITE_NAME}`;

    const description =
      page?.description ||
      "The requested page could not be found.";

    // Browser title

    document.title = title;

    // Primary SEO

    updateMeta("name", "description", description);

    updateMeta(
      "name",
      "robots",
      page ? "index, follow" : "noindex, follow"
    );

    // Open Graph

    updateMeta("property", "og:title", title);

    updateMeta(
      "property",
      "og:description",
      description
    );

    updateMeta(
      "property",
      "og:site_name",
      SITE_NAME
    );

    updateMeta("property", "og:type", "website");

    // Twitter / X

    updateMeta("name", "twitter:title", title);

    updateMeta(
      "name",
      "twitter:description",
      description
    );

    updateMeta(
      "name",
      "twitter:card",
      "summary_large_image"
    );
  }, [pathname]);

  return null;
};

export default SEO;