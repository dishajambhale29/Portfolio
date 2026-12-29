import { useEffect, useState } from "react";

export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  const sectionKey = ids.join("|");

  useEffect(() => {
    const sectionIds = sectionKey.split("|");
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((element) => element instanceof HTMLElement);

    if (elements.length === 0) return undefined;

    const visible = new Map(elements.map((element) => [element.id, 0]));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let next = null;
        let best = 0;
        visible.forEach((ratio, id) => {
          if (ratio > best) {
            best = ratio;
            next = id;
          }
        });

        if (next) setActive(next);
      },
      {
        rootMargin: "-18% 0px -45% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [sectionKey]);

  return [active, setActive];
}
