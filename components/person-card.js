export function PersonCard({ person }) {
  return (
    <article className="person-card">
      <div className="person-media">
        {person.image ? (
          <img src={person.image} alt={person.name} className="person-image" />
        ) : (
          <div className="person-placeholder">Photo not available</div>
        )}
      </div>
      <div className="person-body">
        <h3>{person.name}</h3>
        <p className="person-role">{person.role}</p>
        {person.specialization ? <p>{person.specialization}</p> : null}
        {person.level ? <p>{person.level}</p> : null}
        {person.email ? <p>{person.email}</p> : null}
      </div>
    </article>
  );
}
