import MemberCard from "./MemberCard"

function TeamGrid({team}) {
    return(
        <section className="team-grid">
            {team.map((member) => (
                <MemberCard 
                key={member.id}
                name={member.name}
                photo={member.photo}
                department={member.department}
                role={member.role}
                city={member.city}
                />
            ))}
        </section>
    )
}

export default TeamGrid
