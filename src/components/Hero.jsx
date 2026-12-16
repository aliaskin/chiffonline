import { motion, useScroll, useTransform } from "framer-motion";
import { useLang } from "../lang.jsx";
import { Icon, Magnetic } from "./UI.jsx";

const ease = [0.22, 1, 0.36, 1];
const up = (d = 0) => ({ initial: { opacity: 0, y: 40 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1, delay: d, ease } });

export default function Hero() {
  const { t, wa, L } = useLang();
  const { scrollY } = useScroll();
  const yA = useTransform(scrollY, [0, 700], [0, 80]);
  const yB = useTransform(scrollY, [0, 700], [0, -70]);
  const yC = useTransform(scrollY, [0, 700], [0, 40]);
  return (
    <section className="hero" id="top">
      <div className="hero-txt" key={L}>
        <motion.p className="eyebrow" {...up(0.1)}>{t.eyebrow}</motion.p>
        <motion.h1 {...up(0.25)} dangerouslySetInnerHTML={{ __html: t.h1 }} />
        <motion.p className="lead" {...up(0.4)}>{t.lead}</motion.p>
        <motion.div className="cta" {...up(0.55)}>
          <Magnetic className="btn" href={wa()} target="_blank" rel="noopener"><Icon id="wa" /><span>{t.cta1}</span></Magnetic>
          <Magnetic className="btn ghost" href="#collection">{t.cta2}</Magnetic>
        </motion.div>
        <motion.ul className="chips" {...up(0.7)}>
          <li>{t.chip1}</li><li>{t.chip2}</li><li>{t.chip3}</li>
        </motion.ul>
      </div>
      <div className="hero-vis">
        <motion.div className="arch" style={{ y: yC }} initial={{ opacity: 0, scale: 0.92, borderRadius: "40px" }} animate={{ opacity: 1, scale: 1, borderRadius: "200px 200px 14px 14px" }} transition={{ duration: 1.3, ease }}>
          <video src="/media/video/v1.mp4" poster="/media/posters/v1.jpg" autoPlay muted loop playsInline />
        </motion.div>
        <motion.div className="float f1" style={{ y: yA }}>
          <motion.img src="/media/photos/camel.jpg" alt="" initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0, y: [0, -14, 0] }} transition={{ opacity: { duration: 1, delay: 0.8 }, x: { duration: 1, delay: 0.8, ease }, y: { duration: 7, repeat: Infinity, ease: "easeInOut" } }} />
        </motion.div>
        <motion.div className="float f2" style={{ y: yB }}>
          <motion.img src="/media/photos/black.jpg" alt="" initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0, y: [0, -14, 0] }} transition={{ opacity: { duration: 1, delay: 1 }, x: { duration: 1, delay: 1, ease }, y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 } }} />
        </motion.div>
        <motion.svg className="seal" viewBox="0 0 120 120" animate={{ rotate: 360 }} transition={{ duration: 22, repeat: Infinity, ease: "linear" }}>
          <defs><path id="c" d="M60 60m-46 0a46 46 0 1 1 92 0a46 46 0 1 1-92 0" /></defs>
          <text><textPath href="#c">{t.seal.repeat(2)}</textPath></text>
          <circle cx="60" cy="60" r="4" />
        </motion.svg>
      </div>
    </section>
  );
}
