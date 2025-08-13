import './App.css'
import CreateBudget from './componnents/CreateBudget/CreateBudget'
import ListBudget from './componnents/ListBudget/ListBudget'

function App() {
  

  return (
    <>
      <div className="appContainer">
      <CreateBudget />
      <ListBudget />
      </div>
    </>
  )
}

export default App
