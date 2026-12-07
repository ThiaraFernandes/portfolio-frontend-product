import { useEffect } from "react";

/**
 * Aparecimento leve, uma única vez, das seções que começam fora da tela.
 * Sem JavaScript ou com movimento reduzido, o conteúdo fica sempre visível.
 */
const useReveal = () => {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(document.querySelectorAll<HTMLElement>("main section[id] > *")).filter(
      (element) => element.getBoundingClientRect().top > window.innerHeight,
    );

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.setAttribute("data-reveal", "visible");
        observer.unobserve(entry.target);
      });
    });

    targets.forEach((element) => {
      element.setAttribute("data-reveal", "hidden");
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
      targets.forEach((element) => element.removeAttribute("data-reveal"));
    };
  }, []);
};

export default useReveal;
