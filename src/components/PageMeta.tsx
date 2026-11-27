import { useEffect } from "react";

type PageMetaProps = {
  title: string;
  description: string;
};

const DESCRIPTION_SELECTOR = 'meta[name="description"]';
const OG_TITLE_SELECTOR = 'meta[property="og:title"]';
const OG_DESCRIPTION_SELECTOR = 'meta[property="og:description"]';

function upsertMeta(
  selector: string,
  attribute: "name" | "property",
  value: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, selector.match(/"([^"]+)"/)?.[1] ?? "");
    document.head.append(element);
  }
  element.setAttribute("content", value);
}

/** Atur judul dan deskripsi per rute untuk SPA (docs/03, docs/06). */
export function PageMeta({ title, description }: PageMetaProps) {
  useEffect(() => {
    document.title = title;
    upsertMeta(DESCRIPTION_SELECTOR, "name", description);
    upsertMeta(OG_TITLE_SELECTOR, "property", title);
    upsertMeta(OG_DESCRIPTION_SELECTOR, "property", description);
  }, [description, title]);

  return null;
}
