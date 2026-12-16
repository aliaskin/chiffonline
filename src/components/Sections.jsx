import { motion } from "framer-motion";
import { useLang } from "../lang.jsx";
import { Icon, Magnetic, Reveal } from "./UI.jsx";

export function Marquee() {
  const { t } = useLang();
  const row = t.m.map((x) => <span key={x}>{x}</span>);
  return (
    <div className="marquee">
      <div id="mq">{[...Array(6)].flatMap((_, i) => t.m.map((x) => <span key={i + x}>{x}</span>))}</div>
    </div>
  );
}

export function Why() {
  const { t } = useLang();
  return (
    <section className="sec" id="why">
      <div className="head"><Reveal as="p" className="eyebrow">{t.w_eye}</Reveal><Reveal as="h2" delay={0.08}>{t.w_h}</Reveal></div>
      <div className="feats">
        {[1, 2, 3, 4].map((n) => (
          <Reveal key={n} delay={n * 0.1} className="feat">
            <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 300 }}>
              <b>0{n}</b><h3>{t["f" + n + "h"]}</h3><p>{t["f" + n]}</p>
            </motion.div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function Steps() {
  const { t } = useLang();
  return (
    <section className="sec cream" id="order">
      <div className="head"><Reveal as="p" className="eyebrow">{t.d_eye}</Reveal><Reveal as="h2" delay={0.08}>{t.d_h}</Reveal></div>
      <ol className="steps">
        {[1, 2, 3].map((n) => (
          <motion.li key={n} initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay: n * 0.12, ease: [0.22, 1, 0.36, 1] }}>
            <i>{n}</i><span>{t["s" + n]}</span>
          </motion.li>
        ))}
      </ol>
    </section>
  );
}

export function Contact() {
  const { t, wa } = useLang();
  return (
    <section className="sec contact" id="contact">
      <motion.img className="clogo" src="/media/logo.png" alt="Chiffon Line" initial={{ scale: 0.6, opacity: 0, rotate: -20 }} whileInView={{ scale: 1, opacity: 1, rotate: 0 }} viewport={{ once: true }} transition={{ type: "spring", stiffness: 140, damping: 14 }} />
      <Reveal as="h2">{t.k_h}</Reveal>
      <Reveal as="p" delay={0.1}>{t.k_p}</Reveal>
      <Reveal delay={0.2}><a className="phone" href="tel:+905367337056">+90 536 733 70 56</a></Reveal>
      <Reveal className="cta c" delay={0.3}>
        <Magnetic className="btn lt" href={wa()} target="_blank" rel="noopener"><Icon id="wa" />WhatsApp</Magnetic>
        <Magnetic className="btn lt" href="https://t.me/chiffon_bagnaxclusive" target="_blank" rel="noopener"><Icon id="tg" />Telegram</Magnetic>
        <Magnetic className="btn lt" href="https://www.instagram.com/chiffonline/" target="_blank" rel="noopener"><Icon id="ig" />Instagram</Magnetic>
      </Reveal>
    </section>
  );
}

export function Footer() {
  const { t } = useLang();
  return <footer><span>© {new Date().getFullYear()} Chiffon Line</span><span>{t.foot}</span></footer>;
}

export function Fab() {
  const { wa } = useLang();
  return (
    <motion.a className="fab" href={wa()} target="_blank" rel="noopener" aria-label="WhatsApp" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 15 }} whileHover={{ scale: 1.1 }}>
      <span className="pulse" /><Icon id="wa" />
    </motion.a>
  );
}
