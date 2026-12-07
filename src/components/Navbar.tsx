import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "@/components/base/Container";
import useActiveSection from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const links = [
  { label: "Sobre", id: "sobre" },
  { label: "Habilidades", id: "habilidades" },
  { label: "Projetos", id: "projetos" },
  { label: "Experiência", id: "experiencia" },
  { label: "Contato", id: "contato" },
];

const sectionIds = links.map((link) => link.id);

// Mesmo valor do breakpoint "lg" do Tailwind
const DESKTOP_QUERY = "(min-width: 1024px)";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const active = useActiveSection(sectionIds);
  const close = () => setOpen(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 8);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (!open) return;

    const desktop = window.matchMedia(DESKTOP_QUERY);
    const previousOverflow = document.body.style.overflow;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggleRef.current?.focus();
    };
    const handleResize = () => {
      if (desktop.matches) setOpen(false);
    };

    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKey);
    desktop.addEventListener("change", handleResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKey);
      desktop.removeEventListener("change", handleResize);
    };
  }, [open]);

  const renderLinks = (className: string) =>
    links.map((link) => (
      <li key={link.id}>
        <a
          href={`#${link.id}`}
          onClick={close}
          aria-current={active === link.id ? "true" : undefined}
          className={cn(
            "flex min-h-11 items-center border-b-2 border-transparent font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground aria-[current]:border-gold aria-[current]:text-primary",
            className,
          )}
        >
          {link.label}
        </a>
      </li>
    ));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200",
          scrolled || open ? "border-border bg-background/95 shadow-soft backdrop-blur-sm" : "border-transparent bg-background",
        )}
      >
        <nav aria-label="Principal">
          <Container className="flex h-header items-center justify-between gap-4">
            <a href="#" onClick={close} className="flex min-h-11 items-center gap-3">
              <img src="/logo-orquidea.svg" alt="" width={45} height={36} className="h-9 w-auto" />
              <span className="font-display text-xl font-semibold">Thiara Fernandes</span>
            </a>

            <ul className="hidden items-center gap-2 lg:flex">{renderLinks("px-3")}</ul>

            <button
              ref={toggleRef}
              type="button"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg lg:hidden"
              onClick={() => setOpen((value) => !value)}
              aria-label={open ? "Fechar menu" : "Abrir menu"}
              aria-expanded={open}
              aria-controls="mobile-menu"
            >
              {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </Container>

          <div id="mobile-menu" hidden={!open} className="max-h-[calc(100dvh-var(--header-height))] overflow-y-auto border-t border-border bg-background lg:hidden">
            <Container>
              <ul className="flex flex-col gap-1 py-3">{renderLinks("text-lg")}</ul>
            </Container>
          </div>
        </nav>
      </header>

      {open && <div className="fixed inset-0 z-40 bg-foreground/30 lg:hidden" onClick={close} aria-hidden="true" />}
    </>
  );
};

export default Navbar;
