import { useState } from 'react'
import './App.css'
import DepartmentList from './components/DepartmentList.jsx'
import Header from './components/Header'
import TeamGrid from './components/TeamGrid.jsx'
import { team } from './data/team.js'
import SearchBar from './components/SearchBar.jsx'
import AddMemberForm from './components/AddMemberForm.jsx'

function App() {
  const [department, setDepartment] = useState('كل الموظفين');
  const [searchValue, setSearchValue] = useState("");
  const [members, setMembers] = useState(team);

  const departments = [...new Set(members.map((member) => member.department))];
  const visible = members.filter((member) => {
    const departmentMatch = department === "كل الموظفين" || member.department === department;
    const searchMatch = member.name.includes(searchValue.trim()) || member.role.includes(searchValue.trim()) 
    return departmentMatch && searchMatch;
  })

  function onAdd(newMember) {
    setMembers((prev)=> {
      const nextId = Math.max(0, ...prev.map((member) => member.id)) + 1 
      return [...prev, {...newMember, id: nextId, photo: "/avatars/boy.jpg"}]
    })
  }

  return (
    <main className='page'>
      <Header title={"دليل اعضاء الفريق"} count={visible.length} />
      <SearchBar value={searchValue} onChange={setSearchValue} />
      <DepartmentList 
      team={members} 
      departments={departments}
      selectedDepartment={department}
      setDepartment={setDepartment}
      />
      <TeamGrid team={visible} />
      <AddMemberForm departments={departments} onAdd={onAdd}/>
    </main>
  )
}

export default App
