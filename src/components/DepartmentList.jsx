
function DepartmentList({team, departments, selectedDepartment, setDepartment}) {
    const options = ['كل الموظفين', ...departments]
    return (
        <>
            <ul className="departments">
                {options.map((department) => {
                    const count = department === "كل الموظفين" ?
                    team.length : 
                    team.filter((member) => 
                        member.department === department).length

                    const isSelected = department === selectedDepartment;
                    return (
                        <li key={department}>
                            <button
                            type="button"
                            className={isSelected ? "chip selected" : "chip"}
                            onClick={() => setDepartment(department)}
                            >
                                {department} <strong>{count}</strong>
                            </button>
                        </li>
                    )
                })}
            </ul>
        </>
    )
}

export default DepartmentList