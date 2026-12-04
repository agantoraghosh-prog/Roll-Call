import { useEffect } from "react";

/**
 * Copies each table's header text onto its cells as `data-label`, so that on
 * phones the CSS can stack every row into a labelled card instead of forcing
 * a sideways-scrolling table. Works for every table in the app automatically.
 */
export default function TableLabeler() {
  useEffect(() => {
    let raf = 0;

    const label = () => {
      raf = 0;
      document.querySelectorAll("table").forEach((table) => {
        const heads = Array.from(table.querySelectorAll("thead th")).map((th) =>
          th.textContent.replace(/\(.*?\)/g, "").trim()
        );
        if (!heads.length) return;
        table.querySelectorAll("tbody tr").forEach((tr) => {
          Array.from(tr.children).forEach((cell, i) => {
            if (cell.colSpan > 1) {
              if (!cell.hasAttribute("data-full")) cell.setAttribute("data-full", "");
              return;
            }
            const text = heads[i] || "";
            if (cell.getAttribute("data-label") !== text) cell.setAttribute("data-label", text);
          });
        });
      });
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(label);
    };

    label();
    const observer = new MutationObserver(schedule);
    observer.observe(document.body, { childList: true, subtree: true, characterData: true });

    return () => {
      observer.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
