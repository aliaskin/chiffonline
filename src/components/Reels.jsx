import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "../lang.jsx";
import { VIDEOS } from "../i18n.js";
import { Reveal } from "./UI.jsx";

function Card({ v, i, open }) {
  const { t } = useLang();
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current, vid = el.querySelector("video");
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? vid.play().catch(() => {}) : vid.pause()), { threshold: 0.5 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <motion.div ref={ref} className="vcard" onClick={() => open(v.n)} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-40px" }} transition={{ duration: 0.8, delay: i * 0.07 }} whileHover={{ y: -8 }}>
      <video src={`/media/video/v${v.n}.mp4`} poster={`/media/posters/v${v.n}.jpg`} muted loop playsInline preload="none" />
      <span>{t.vk[v.k]}</span>
    </motion.div>
  );
}

export default function Reels() {
  const { t } = useLang();
  const rail = useRef(null);
  const [cur, setCur] = useState(null);
  useEffect(() => {
    const k = (e) => e.key === "Escape" && setCur(null);
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, []);
  const go = (d) => rail.current.scrollBy({ left: d * 520, behavior: "smooth" });
  return (
    <section className="sec dark" id="video">
      <div className="head">
        <Reveal as="p" className="eyebrow">{t.v_eye}</Reveal>
        <Reveal as="h2" delay={0.08}>{t.v_h}</Reveal>
        <Reveal as="p" className="sub" delay={0.16}>{t.v_p}</Reveal>
      </div>
      <div className="rail-wrap">
        <button className="arr l" aria-label="prev" onClick={() => go(-1)}>‹</button>
        <button className="arr r" aria-label="next" onClick={() => go(1)}>›</button>
        <div className="rail" ref={rail}>
          {VIDEOS.map((v, i) => <Card key={v.n} v={v} i={i} open={setCur} />)}
        </div>
      </div>
      <AnimatePresence>
        {cur && (
          <motion.div className="modal on" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setCur(null)}>
            <button className="x" aria-label="close">×</button>
            <motion.video src={`/media/video/v${cur}.mp4`} controls autoPlay loop playsInline onClick={(e) => e.stopPropagation()} initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} transition={{ type: "spring", stiffness: 260, damping: 26 }} />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
