import { useEffect } from "react";

const upsertMeta = (attrName, attrValue, content) => {
  let element = document.querySelector(`meta[${attrName}='${attrValue}']`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
};

const Seo = ({
  title = "TravelGO | Bike Tours & Mountain Trips",
  description = "TravelGO offers premium bike tours and mountain adventure trips across India. Book your next ride and explore Leh Ladakh, Spiti Valley, Manali, and more.",
  keywords = "travel website, bike tours, mountain trips, Leh Ladakh tour, Spiti Valley ride, adventure travel India, bike travel booking",
  url,
  image,
}) => {
  useEffect(() => {
    document.title = title;

    upsertMeta("name", "description", description);
    upsertMeta("name", "keywords", keywords);
    upsertMeta("name", "twitter:card", "summary_large_image");
    upsertMeta("name", "twitter:title", title);
    upsertMeta("name", "twitter:description", description);
    if (image) upsertMeta("name", "twitter:image", image);

    upsertMeta("property", "og:title", title);
    upsertMeta("property", "og:description", description);
    upsertMeta("property", "og:type", "website");
    if (url) upsertMeta("property", "og:url", url);
    if (image) upsertMeta("property", "og:image", image);
  }, [title, description, keywords, url, image]);

  return null;
};

export default Seo;
