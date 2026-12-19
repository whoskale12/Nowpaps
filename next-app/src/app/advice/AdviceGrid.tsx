"use client";

import Image from "next/image";
import { useState } from "react";

type Article = { href: string; image: string; title: string };

export default function AdviceGrid({ articles }: { articles: Article[] }) {
  const [shown, setShown] = useState(25);
  const [view, setView] = useState<"grid" | "list">("grid");
  const visible = articles.slice(0, shown);
  return (
    <>
      <section className="advice-grid" data-view={view}>
        {visible.map((article) => (
          <a key={article.href} className="advice-card" href={article.href} target="_blank" rel="noreferrer">
            <span className="advice-card__media"><Image src={article.image} alt={article.title} fill sizes="(max-width: 767px) 100vw, 33vw" /></span>
            <h2 className="advice-card__name capsize">{article.title}</h2>
          </a>
        ))}
      </section>
      {shown < articles.length && <button className="load-more capsize" type="button" onClick={() => setShown((count) => Math.min(count + 17, articles.length))}>Load More</button>}
      <div className="view-toggle">
        <div className="view-toggle__inner">
          <button type="button" data-view="grid" aria-pressed={view === "grid"} onClick={() => setView("grid")}>Grid</button>
          <button type="button" data-view="list" aria-pressed={view === "list"} onClick={() => setView("list")}>List</button>
        </div>
      </div>
    </>
  );
}
