export function SectionHeading({
  eyebrow,
  title,
  body
}: {
  eyebrow?: string;
  title: string;
  body?: string;
}) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p> : null}
      <h2 className="mt-2 text-2xl font-semibold text-balance sm:text-3xl">{title}</h2>
      {body ? <p className="mt-3 text-muted-foreground">{body}</p> : null}
    </div>
  );
}
