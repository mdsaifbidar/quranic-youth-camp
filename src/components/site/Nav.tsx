import { useEffect, useState } from "react";

const links = [
  { href: "#ch1", label: "Ch 1" },
  { href: "#ch2", label: "Ch 2" },
  { href: "#ch3", label: "Ch 3" },
  { href: "#ch4", label: "Ch 4" },
  { href: "#ch5", label: "Ch 5" },
  { href: "#ch6", label: "Ch 6" },
  { href: "#ch7", label: "Ch 7" },
  { href: "#ch8", label: "Ch 8" },
];

export const Nav = () => {
  const [active, setActive] = useState<string>("");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(`#${e.target.id}`);
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );
    links.forEach((l) => {
      const el = document.querySelector(l.href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/85 backdrop-blur-lg border-b border-[hsl(var(--hairline))]"
          : "bg-transparent"
      }`}
    >
      <div className="container-wide flex h-16 items-center justify-between">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground font-display text-lg leading-none">
            ق
          </span>
          <span className="font-display text-base font-medium tracking-tight">
            Quranic Youth Camp
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`nav-link ${active === l.href ? "active text-foreground" : ""}`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#contents"
          className="hidden md:inline-flex items-center text-xs font-medium text-primary hover:text-primary/80 transition-colors"
        >
          Contents →
        </a>
      </div>
    </header>
  );
};
