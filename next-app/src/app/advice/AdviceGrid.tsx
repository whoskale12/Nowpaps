"use client";

import { useState } from "react";
import AdviceLightbox from "./AdviceLightbox";

type Article = {
  title: string;
  date: string;
  image: string;
  caption: string;
  igUrl?: string;
};

export default function AdviceGrid({ articles }: { articles: Article[] }) {
  const [selected, setSelected] = useState<Article | null>(null);

  return (
    <>
      {/* CSS Masonry layout: columns auto-distribute items to fill vertical space */}
      <section className="pt-24 px-2.5 columns-1 sm:columns-2 lg:columns-3 gap-2.5">
        {articles.map((article) => (
          <button
            key={article.title}
            className="advice-card break-inside-avoid mb-2.5"
            onClick={() => setSelected(article)}
            type="button"
            aria-label={`View ${article.title}`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              className="advice-card__img w-full h-auto block"
              src={article.image}
              alt={article.title}
            />
            <h2 className="advice-card__name capsize">{article.title}</h2>
          </button>
        ))}
      </section>

      <AdviceLightbox article={selected} onClose={() => setSelected(null)} />
    </>
  );
}
