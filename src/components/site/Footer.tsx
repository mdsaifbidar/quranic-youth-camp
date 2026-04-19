export const Footer = () => (
  <footer className="mt-32 border-t border-[hsl(var(--hairline))] bg-surface">
    <div className="container-wide py-14">
      <div className="grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-primary-foreground font-display text-lg leading-none">
              ق
            </span>
            <span className="font-display text-base font-medium">Quranic Youth Camp</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-xs">
            Towards a meaningful life — a workbook for the youth, by Students Islamic Organisation of India, Karnataka Zone.
          </p>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">Chapters</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a href="#basics" className="hover:text-foreground transition-colors">Basics of Islam</a></li>
            <li><a href="#worship" className="hover:text-foreground transition-colors">Namaz, Taharah & Ghusl</a></li>
            <li><a href="#purpose" className="hover:text-foreground transition-colors">Purpose of Life</a></li>
            <li><a href="#study" className="hover:text-foreground transition-colors">Quran Study Circle</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wider text-foreground">Resources</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li><a href="#cases" className="hover:text-foreground transition-colors">Case Studies</a></li>
            <li><a href="#drama" className="hover:text-foreground transition-colors">Drama & Skits</a></li>
            <li><a href="#duas" className="hover:text-foreground transition-colors">Du'a Collection</a></li>
          </ul>
        </div>
      </div>

      <div className="hairline mt-12 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-muted-foreground">
        <p>© 2026 Students Islamic Organisation of India, Karnataka Zone.</p>
        <p>Crafted for reflection and study.</p>
      </div>
    </div>
  </footer>
);
