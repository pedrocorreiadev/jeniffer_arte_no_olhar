"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  beforeAfterPairs,
  beforeAfterResults,
  type BeforeAfterPair,
  type BeforeAfterResult,
  type ImageAsset,
  type ServiceCategory,
} from "@/config/site";
import "./results-gallery.css";

type GalleryImage = ImageAsset & { title: string; stage: string; category: ServiceCategory };
type GalleryEntry =
  | { kind: "comparison"; item: BeforeAfterPair }
  | { kind: "result"; item: BeforeAfterResult };

const categoryNames: Record<ServiceCategory, string> = {
  sobrancelhas: "Sobrancelhas",
  cilios: "Cílios",
  combo: "Combo",
};

const galleryEntries: GalleryEntry[] = [];
for (let index = 0; index < Math.max(beforeAfterPairs.length, beforeAfterResults.length); index += 1) {
  if (beforeAfterPairs[index]) galleryEntries.push({ kind: "comparison", item: beforeAfterPairs[index] });
  if (beforeAfterResults[index]) galleryEntries.push({ kind: "result", item: beforeAfterResults[index] });
}

const galleryImages: GalleryImage[] = galleryEntries.flatMap((entry) =>
  entry.kind === "comparison"
    ? [
        { ...entry.item.before, title: entry.item.title, stage: "Antes", category: entry.item.category },
        { ...entry.item.after, title: entry.item.title, stage: "Depois", category: entry.item.category },
      ]
    : [{ ...entry.item, title: entry.item.title, stage: "Resultado", category: entry.item.category }],
);

const availableCategories = Array.from(new Set(galleryEntries.map(({ item }) => item.category)));

function GalleryIcon({ name }: { name: "expand" | "close" | "left" | "right" }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {name === "expand" && <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />}
      {name === "close" && <path d="m6 6 12 12M6 18 18 6" />}
      {name === "left" && <path d="m14 5-7 7 7 7" />}
      {name === "right" && <path d="m10 5 7 7-7 7" />}
    </svg>
  );
}

export default function ResultsGallery() {
  const [category, setCategory] = useState<ServiceCategory | "todos">("todos");
  const [openImageIndex, setOpenImageIndex] = useState<number | null>(null);
  const visibleEntries = galleryEntries.filter(({ item }) => category === "todos" || category === item.category);
  const visibleImages = galleryImages.filter((image) => category === "todos" || category === image.category);

  function openImage(src: string) {
    const index = visibleImages.findIndex((image) => image.src === src);
    if (index >= 0) setOpenImageIndex(index);
  }

  return (
    <section className="section results-section" id="antes-depois" aria-labelledby="results-heading" data-reveal>
      <div className="results-introduction">
        <div>
          <p className="eyebrow">A arte de realçar</p>
          <h2 id="results-heading">A beleza está<br />nos <em>detalhes.</em></h2>
        </div>
        <p className="results-description">Olhares reais, belezas únicas. Um pouco do cuidado que ganha forma em cada atendimento.</p>
      </div>

      <div className="results-toolbar">
        <div className="results-filters" role="group" aria-label="Filtrar resultados por procedimento">
          <button type="button" aria-pressed={category === "todos"} onClick={() => setCategory("todos")}>Todos os olhares</button>
          {availableCategories.map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{categoryNames[item]}</button>
          ))}
        </div>
        <span className="results-instruction">Arraste para revelar o antes e depois</span>
      </div>

      <div className="results-editorial-grid" aria-live="polite" aria-atomic="false">
        {visibleEntries.map((entry, index) => (
          <figure className={`results-editorial-item results-editorial-item--${entry.kind}`} key={entry.item.id}>
            {entry.kind === "comparison" ? (
              <BeforeAfterComparison pair={entry.item} onExpand={() => openImage(entry.item.after.src)} />
            ) : (
              <button type="button" className="results-photo-button" onClick={() => openImage(entry.item.src)} aria-label={`Ampliar resultado: ${entry.item.title}`}>
                <Image src={entry.item.src} alt={entry.item.alt} fill sizes="(min-width: 1100px) 30vw, (min-width: 700px) 45vw, 90vw" className="results-photo" />
                <span className="results-stage-label">Resultado real</span>
                <span className="results-expand-mark"><GalleryIcon name="expand" /></span>
              </button>
            )}
            <figcaption className="results-caption">
              <span className="results-caption-number">{String(index + 1).padStart(2, "0")}</span>
              <span>{entry.item.title}</span>
              <span className="results-caption-type">{entry.kind === "comparison" ? "Antes & depois" : "Por Jeni"}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="results-footnote">Cada olhar tem a sua história. Os resultados respeitam as características de cada cliente.</p>
      {openImageIndex !== null && <GalleryLightbox images={visibleImages} initialIndex={openImageIndex} onClose={() => setOpenImageIndex(null)} />}
    </section>
  );
}

function BeforeAfterComparison({ pair, onExpand }: { pair: BeforeAfterPair; onExpand: () => void }) {
  const [position, setPosition] = useState(50);
  const comparisonStyle = { "--comparison-position": `${position}%` } as CSSProperties;

  return (
    <div className="comparison-frame" style={comparisonStyle}>
      <Image src={pair.after.src} alt={pair.after.alt} fill sizes="(min-width: 1100px) 30vw, (min-width: 700px) 45vw, 90vw" className="comparison-photo" />
      <div className="comparison-before-layer">
        <Image src={pair.before.src} alt={pair.before.alt} fill sizes="(min-width: 1100px) 30vw, (min-width: 700px) 45vw, 90vw" className="comparison-photo" />
      </div>
      <span className="comparison-label comparison-label--before">Antes</span>
      <span className="comparison-label comparison-label--after">Depois</span>
      <span className="comparison-divider" aria-hidden="true"><span>‹<span />›</span></span>
      <input className="comparison-range" type="range" min="0" max="100" step="1" value={position} onChange={(event) => setPosition(Number(event.target.value))} aria-label={`Comparar antes e depois: ${pair.title}`} aria-valuetext={`${position}% da imagem anterior visível`} />
      <button type="button" className="comparison-expand" aria-label={`Ampliar resultado: ${pair.title}`} onClick={onExpand}><GalleryIcon name="expand" /></button>
    </div>
  );
}

function GalleryLightbox({ images, initialIndex, onClose }: { images: GalleryImage[]; initialIndex: number; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [imageIndex, setImageIndex] = useState(initialIndex);
  const image = images[imageIndex];
  const imageCount = images.length;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    function handleKeys(event: KeyboardEvent) {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setImageIndex((current) => (current + 1) % imageCount);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setImageIndex((current) => (current - 1 + imageCount) % imageCount);
      }
    }
    dialog.addEventListener("keydown", handleKeys);
    return () => {
      dialog.removeEventListener("keydown", handleKeys);
      dialog.close();
      document.body.style.overflow = originalOverflow;
    };
  }, [imageCount]);

  return (
    <dialog ref={dialogRef} className="gallery-lightbox" aria-labelledby="gallery-lightbox-title" onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="gallery-lightbox-content">
        <div className="gallery-lightbox-header">
          <div><p className="gallery-lightbox-stage">{image.stage}</p><h3 id="gallery-lightbox-title">{image.title}</h3></div>
          <button type="button" className="gallery-lightbox-control" onClick={onClose} aria-label="Fechar imagem ampliada" autoFocus><GalleryIcon name="close" /></button>
        </div>
        <div className="gallery-lightbox-image-frame"><Image key={image.src} src={image.src} alt={image.alt} fill sizes="(min-width: 900px) 80vw, 100vw" className="gallery-lightbox-image" /></div>
        <div className="gallery-lightbox-footer">
          <button type="button" className="gallery-lightbox-control" onClick={() => setImageIndex((current) => (current - 1 + imageCount) % imageCount)} aria-label="Imagem anterior"><GalleryIcon name="left" /></button>
          <p aria-live="polite" aria-atomic="true">{String(imageIndex + 1).padStart(2, "0")} <span>/ {String(imageCount).padStart(2, "0")}</span></p>
          <button type="button" className="gallery-lightbox-control" onClick={() => setImageIndex((current) => (current + 1) % imageCount)} aria-label="Próxima imagem"><GalleryIcon name="right" /></button>
        </div>
      </div>
    </dialog>
  );
}
