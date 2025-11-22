"use client";

import { useEffect, useState } from "react";

const phrases = [
  "كلمة نور",
  "نور يضيء القلب",
  "نور المعرفة",
  "نور الإلهام",
  "نور الأمل"
];

export default function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main className="page">
      <div className="overlay" />
      <div className="content">
        <div className="glow" aria-hidden="true" />
        <h1>{phrases[index]}</h1>
        <p>
          استمتع بتجربة تفاعلية تعبر عن جمال كلمة نور وتأثيرها المضيء في حياتنا.
        </p>
        <button type="button" className="cta">
          اكتشف المزيد
        </button>
      </div>
    </main>
  );
}
