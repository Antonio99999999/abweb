"use client";

import { useEffect, useState } from "react";

/* UI: Filtro per categoria — tutte le schede restano nell'HTML (le legge anche chi non usa
   JavaScript, e i motori di ricerca): il filtro le nasconde soltanto, con l'attributo hidden.
   Il numero di articoli mostrati viene annunciato agli screen reader. */
export function BlogFilter({ gridId, categories, total }: {
  gridId: string;
  categories: { name: string; count: number }[];
  total: number;
}) {
  const [active, setActive] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    const grid = document.getElementById(gridId);
    if (!grid) return;
    const cards = Array.from(grid.querySelectorAll<HTMLElement>("[data-category]"));
    for (const card of cards) {
      const show = !active || card.dataset.category === active;
      const wasHidden = card.hidden;
      card.hidden = !show;
      // Le schede che ricompaiono entrano con una dissolvenza breve (vedi blog.css)
      if (show && wasHidden) {
        card.classList.remove("is-filter-in");
        void card.offsetWidth;
        card.classList.add("is-filter-in");
      }
    }
  }, [active, gridId]);

  function choose(name: string | null) {
    setActive(name);
    const count = name ? categories.find((c) => c.name === name)?.count ?? 0 : total;
    setAnnouncement(name ? `${count} articoli in ${name}` : `Tutti i ${total} articoli`);
  }

  return (
    <div className="blog-filter" role="group" aria-label="Filtra gli articoli per categoria">
      <button type="button" className="blog-chip" aria-pressed={active === null} onClick={() => choose(null)}>
        Tutti <span>{total}</span>
      </button>
      {categories.map((category) => (
        <button key={category.name} type="button" className="blog-chip" aria-pressed={active === category.name} onClick={() => choose(category.name)}>
          {category.name} <span>{category.count}</span>
        </button>
      ))}
      <p className="sr-only" aria-live="polite">{announcement}</p>
    </div>
  );
}
