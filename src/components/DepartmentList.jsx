
function DepartmentList({team}) {
    const departments = [...new Set(team.map((member) => member.department))];
    console.log(departments);
    return (
        <>
            <ul className="departments">
                {departments.map((department) => {
                    const count = team.filter((member) => member.department === department).length
                    return (
                        <li key={department}>
                            {department} <strong>{count}</strong>
                        </li>
                    )
                })}
            </ul>
        </>
    )
}

export default DepartmentList