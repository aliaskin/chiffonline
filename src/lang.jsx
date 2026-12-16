import { createContext, useContext, useEffect, useState } from "react";
import { T, PHONE } from "./i18n.js";
const Ctx = createContext(null);
export function LangProvider({ children }) {
  const [L, setL] = useState(() => (typeof localStorage !== "undefined" && T[localStorage.l] ? localStorage.l : "ru"));
  useEffect(() => {
    localStorage.l = L;
    document.documentElement.lang = L === "kz" ? "kk" : L;
    document.title = T[L].title;
  }, [L]);
  const t = T[L];
  const wa = (msg) => `https://wa.me/${PHONE}?text=${encodeURIComponent(msg ?? t.wa)}`;
  return <Ctx.Provider value={{ L, setL, t, wa }}>{children}</Ctx.Provider>;
}
export const useLang = () => useContext(Ctx);
