"use client";

import Image from "next/image";

type Article = {
  title: string;
  date: string;
  image: string;
  caption: string;
  igUrl?: string;
};

interface AdviceLightboxProps {
  article: Article | null;
  onClose: () => void;
}

export default function AdviceLightbox({ article, onClose }: AdviceLightboxProps) {
  if (!article) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="advice-lightbox__backdrop"
        onClick={onClose}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        aria-hidden="true"
      />

      {/* Modal */}
      <dialog className="advice-lightbox" open onClick={(e) => e.currentTarget === e.target && onClose()}>
        <div className="advice-lightbox__inner">
          {/* Close button */}
          <button
            className="advice-lightbox__close"
            onClick={onClose}
            aria-label="Close lightbox"
            type="button"
          >
            <span aria-hidden="true">×</span>
          </button>

          {/* Content */}
          <div className="advice-lightbox__content">
            {/* Image */}
            <div className="advice-lightbox__image-wrapper">
              <Image
                src={article.image}
                alt={article.title}
                fill
                sizes="(max-width: 767px) 100vw, 80vw"
                className="advice-lightbox__image"
                priority
              />
            </div>

            {/* Info */}
            <div className="advice-lightbox__info">
              <h2 className="advice-lightbox__title capsize">{article.title}</h2>
              <p className="advice-lightbox__date capsize">{article.date}</p>
              <p className="advice-lightbox__caption">{article.caption}</p>

              {article.igUrl && (
                <a
                  href={article.igUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="advice-lightbox__link capsize"
                >
                  View on Instagram
                </a>
              )}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
