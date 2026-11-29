import './App.css'
import DepartmentList from './components/DepartmentList.jsx'
import Header from './components/Header'
import TeamGrid from './components/TeamGrid.jsx'
import { team } from './data/team.js'

function App() {
  return (
    <main className='page'>
      <Header title={"دليل اعضاء الفريق"} count={team.length} />
      <DepartmentList team={team} />
      <TeamGrid team={team} />
    </main>
  )
}

export default App
