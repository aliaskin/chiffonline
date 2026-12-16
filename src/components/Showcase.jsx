import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useLang } from "../lang.jsx";
import { COLORS } from "../i18n.js";
import { Icon, Magnetic, Reveal } from "./UI.jsx";

export default function Showcase() {
  const { t, wa } = useLang();
  const [col, setCol] = useState("black");
  const name = t.colors[col];
  return (
    <section className="sec" id="collection">
      <div className="split">
        <Reveal className="viewer">
          <div className="stage">
            <AnimatePresence mode="popLayout">
              <motion.img key={col} src={`/media/photos/${col}.jpg`} alt={name}
                initial={{ opacity: 0, scale: 1.08, filter: "blur(8px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} />
            </AnimatePresence>
          </div>
          <div className="thumbs">
            {COLORS.map((c) => (
              <button key={c.id} className={c.id === col ? "on" : ""} onClick={() => setCol(c.id)} aria-label={t.colors[c.id]}>
                <img src={`/media/photos/${c.id}.jpg`} alt="" />
              </button>
            ))}
          </div>
        </Reveal>
        <div className="info">
          <Reveal as="p" className="eyebrow">{t.c_eye}</Reveal>
          <Reveal as="h2" delay={0.08}>{t.c_h}</Reveal>
          <Reveal as="p" className="desc" delay={0.16}>{t.c_p}</Reveal>
          <Reveal delay={0.22}>
            <p className="lab">{t.c_col}: <AnimatePresence mode="wait"><motion.b key={col + name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>{name}</motion.b></AnimatePresence></p>
            <div className="sw">
              {COLORS.map((c) => (
                <button key={c.id} style={{ background: c.hex }} aria-label={t.colors[c.id]} onClick={() => setCol(c.id)}>
                  {c.id === col && <motion.span layoutId="ring" className="ring" transition={{ type: "spring", stiffness: 400, damping: 30 }} />}
                </button>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.3}>
            <Magnetic className="btn" href={wa(t.wac + name)} target="_blank" rel="noopener"><Icon id="wa" /><span>{t.c_cta}</span></Magnetic>
            <p className="fine">{t.c_fine}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
