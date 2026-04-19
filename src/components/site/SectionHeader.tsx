interface Props {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export const SectionHeader = ({ eyebrow, title, description, align = "left" }: Props) => (
  <div className={`max-w-2xl ${align === "center" ? "mx-auto text-center" : ""}`}>
    <span className="eyebrow">{eyebrow}</span>
    <h2 className="display mt-4 text-4xl sm:text-5xl text-foreground">{title}</h2>
    {description && (
      <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{description}</p>
    )}
  </div>
);
