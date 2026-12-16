import { motion, useMotionValue, useSpring } from "framer-motion";
import { useRef } from "react";

export const Icon = ({ id }) => (
  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
    {id === "ig" && (<><g fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /></g><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" /></>)}
    {id === "tg" && <path fill="currentColor" d="M9.78 18.65l.28-4.23 7.68-6.92c.34-.31-.07-.46-.52-.19L7.74 13.3 3.64 12c-.88-.25-.89-.86.2-1.3l15.97-6.16c.73-.33 1.43.18 1.15 1.3l-2.72 12.81c-.19.91-.74 1.13-1.5.71L12.6 16.3l-1.99 1.93c-.23.23-.42.42-.83.42z" />}
    {id === "wa" && <path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.200 8.200 0 1 1 12 20.200zm4.500-6.100c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-1.500-.7-2.500-1.300-3.500-2.900-.3-.4.3-.4.8-1.400.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.8.8-1 1.700-.6 2.800.7 1.800 1.900 3.200 3.600 4.300 1.600 1 2.900 1.100 4 .8.6-.2 1.500-.7 1.700-1.400.2-.6.2-1.100.1-1.200z" />}
  </svg>
);

export const Reveal = ({ children, delay = 0, y = 40, className = "", as = "div", ...p }) => {
  const M = motion[as];
  return (
    <M className={className} initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }} {...p}>
      {children}
    </M>
  );
};

// Button that gently follows the cursor
export function Magnetic({ children, className = "", href, ...p }) {
  const ref = useRef(null);
  const x = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const y = useSpring(useMotionValue(0), { stiffness: 220, damping: 16 });
  const move = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.25);
    y.set((e.clientY - r.top - r.height / 2) * 0.35);
  };
  const leave = () => { x.set(0); y.set(0); };
  return (
    <motion.a ref={ref} href={href} className={className} style={{ x, y }} onMouseMove={move} onMouseLeave={leave} whileTap={{ scale: 0.96 }} {...p}>
      {children}
    </motion.a>
  );
}
