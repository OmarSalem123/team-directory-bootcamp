import { useState } from 'react'
import './App.css'
import DepartmentList from './components/DepartmentList.jsx'
import Header from './components/Header'
import TeamGrid from './components/TeamGrid.jsx'
import { team } from './data/team.js'
import SearchBar from './components/SearchBar.jsx'

function App() {
  const [department, setDepartment] = useState('كل الموظفين');

  const departments = [...new Set(team.map((member) => member.department))];
  const visible = team.filter((member) => {
    const departmentMatch = department === "كل الموظفين" || member.department === department;
    return departmentMatch;
  })

  console.log(visible);
  return (
    <main className='page'>
      <Header title={"دليل اعضاء الفريق"} count={visible.length} />
      <SearchBar />
      <DepartmentList 
      team={team} 
      departments={departments}
      selectedDepartment={department}
      setDepartment={setDepartment}
      />
      <TeamGrid team={visible} />
    </main>
  )
}

export default App
