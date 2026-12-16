import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { useLang } from "../lang.jsx";
import { Magnetic } from "./UI.jsx";

export default function Nav() {
  const { L, setL, t, wa } = useLang();
  const [s, setS] = useState(false);
  const { scrollYProgress } = useScroll();
  const bar = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  useEffect(() => {
    const f = () => setS(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <motion.header className={"nav" + (s ? " s" : "")} initial={{ y: -80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <a className="brand" href="#top" aria-label="Chiffon Line">
        <img src="/media/logo.png" alt="Chiffon Line" /><b>CHIFFON <i>LINE</i></b>
      </a>
      <nav id="menu">
        {[["collection", "nav1"], ["video", "nav2"], ["why", "nav3"], ["order", "nav4"], ["contact", "nav5"]].map(([id, k]) => (
          <a key={id} href={"#" + id}>{t[k]}</a>
        ))}
      </nav>
      <div className="right">
        <div className="lang">
          {["ru", "kz", "tr", "en"].map((l) => (
            <button key={l} className={l === L ? "on" : ""} onClick={() => setL(l)}>{l.toUpperCase()}</button>
          ))}
        </div>
        <Magnetic className="pill" href={wa()} target="_blank" rel="noopener">{t.navcta}</Magnetic>
      </div>
      <motion.i className="progress" style={{ scaleX: bar }} />
    </motion.header>
  );
}
