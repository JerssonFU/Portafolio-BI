import { useLayoutEffect, useRef, useState } from "react";
const narrow = matchMedia("(max-width:900px)");
const barBottom = () =>
  document.querySelector("header").getBoundingClientRect().bottom;
function move(id, smooth) {
  const section = document.getElementById(id);
  if (!section) return;
  const top = scrollY + section.getBoundingClientRect().top - barBottom();
  window.scrollTo({
    top,
    behavior:
      smooth && !matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "smooth"
        : "instant",
  });
}
export function useNavigation(ids, lang) {
  const [mobile, setMobile] = useState(narrow.matches);
  const [active, setActive] = useState(0);
  const position = useRef(Math.max(0, ids.indexOf(location.hash.slice(1))));
  useLayoutEffect(() => {
    history.scrollRestoration = "manual";
    let cancelled = false;
    function mark() {
      const bottom = narrow.matches
        ? document.querySelector("nav").getBoundingClientRect().top
        : innerHeight;
      const middle = (barBottom() + bottom) / 2;
      let i = 0;
      while (
        i < ids.length - 1 &&
        document.getElementById(ids[i + 1]).getBoundingClientRect().top <=
          middle
      )
        i++;
      position.current = i;
      setActive(i);
    }
    function restore() {
      move(ids[Math.max(0, ids.indexOf(location.hash.slice(1)))], true);
    }
    function resize() {
      if (mobile !== narrow.matches) setMobile(narrow.matches);
      else mark();
    }
    const destination = ids[position.current];
    move(destination, false);
    mark();
    document.fonts.ready.then(() => {
      if (!cancelled) {
        move(destination, false);
        mark();
      }
    });
    window.addEventListener("scroll", mark, { passive: true });
    window.addEventListener("resize", resize);
    window.addEventListener("popstate", restore);
    return () => {
      cancelled = true;
      window.removeEventListener("scroll", mark);
      window.removeEventListener("resize", resize);
      window.removeEventListener("popstate", restore);
    };
  }, [ids, lang, mobile]);
  function navigate(e) {
    const anchor = e.target.closest('a[href^="#"]');
    if (!anchor || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (location.hash !== anchor.hash) history.pushState(null, "", anchor.hash);
    move(anchor.hash.slice(1), true);
  }
  return { mobile, active, navigate };
}
