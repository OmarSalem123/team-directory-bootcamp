function MemberCard({photo, name, department, city, role}) {
    return(
        <article className="member-card">
            <img className="member-photo" src={photo} alt={`صورة ${name}`} />
            <h2 className="member-name">{name}</h2>
            <p className="member-role">{role}</p>
            <div className="member-meta">
                <span className="department">{department}</span>
                <span className="city">📍{city}</span>
            </div>
        </article>
    )
}

export default MemberCard