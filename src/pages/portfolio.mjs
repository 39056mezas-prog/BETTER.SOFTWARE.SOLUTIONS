// Portfolio page (replaces Casos, Pesqueras, Robot). Owned by the portfolio agent. Placeholder until built.
import { pageHero } from "../blocks.mjs";
export function portfolio(lang) {
  const es = lang === "es";
  return { key: "portfolio", title: es ? "Portafolio | BSS" : "Portfolio | BSS", description: "", body: pageHero({ h1: es ? "Portafolio" : "Portfolio" }), css: ["/assets/css/portfolio.css"], js: [] };
}
