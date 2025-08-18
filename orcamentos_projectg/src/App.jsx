import './App.css'
import CreateBudget from './componnents/CreateBudget/CreateBudget'
import ListBudget from './componnents/ListBudget/ListBudget'

function App() {
  

  return (
    <>
    <div className="container">
        <div className="createContainer">
      <CreateBudget />
      </div>
      <div className="listContainer">
        <ListBudget />
      </div>
    </div>
      
    </>
  )
}

export default App
