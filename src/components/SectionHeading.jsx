export function SectionHeading({ index, title, description, headingId }) {
  return (
    <div className="max-w-2xl">
      <p className="font-mono text-[11px] tracking-[0.22em] text-accent uppercase">{index}</p>
      <h2
        id={headingId}
        className="mt-3 font-serif text-3xl font-medium tracking-tight text-ink sm:text-4xl lg:text-5xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-sm leading-relaxed text-muted sm:mt-5 sm:text-base lg:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
