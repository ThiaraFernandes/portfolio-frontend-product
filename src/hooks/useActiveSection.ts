import { useEffect, useState } from "react";

/** Id da seção que está sendo lida: a última cujo topo passou do primeiro terço da tela. */
const useActiveSection = (ids: readonly string[]) => {
  const [active, setActive] = useState("");

  useEffect(() => {
    const update = () => {
      const line = window.innerHeight * 0.35;
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = "";

      for (const id of ids) {
        const section = document.getElementById(id);
        if (section && section.getBoundingClientRect().top <= line) current = id;
      }

      setActive(atBottom ? ids[ids.length - 1] : current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids]);

  return active;
};

export default useActiveSection;
