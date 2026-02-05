"use client";

import { useState } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const photos = [
  { src: "/self.jpeg", alt: "self" },
  { src: "/coco.jpeg", alt: "dog" },
  { src: "/frds.jpg", alt: "friends" },
];

export default function PhotosPage() {
  const [index, setIndex] = useState(0);
  const current = photos[index];

  const goPrev = () => setIndex((index + photos.length - 1) % photos.length);
  const goNext = () => setIndex((index + 1) % photos.length);

  return (
    <main className="page">
      <Header />

      <section className="photobook" aria-live="polite">
        <div className="photobook__frame">
          <img className="photobook__image" src={current.src} alt={current.alt} title={current.alt} />
          <button
            className="photobook__tap photobook__tap--left"
            onClick={goPrev}
            type="button"
            aria-label="Previous photo"
          />
          <button
            className="photobook__tap photobook__tap--right"
            onClick={goNext}
            type="button"
            aria-label="Next photo"
          />
        </div>
      </section>

      <Footer />
    </main>
  );
}
