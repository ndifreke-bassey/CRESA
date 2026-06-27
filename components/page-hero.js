export function PageHero({ eyebrow, title, description, badge }) {
  return (
    <section className="page-hero">
      <div className="page-hero-copy">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {badge ? (
        <aside className="page-hero-badge">
          <strong>{badge.title}</strong>
          <span>{badge.body}</span>
        </aside>
      ) : null}
    </section>
  );
}
