import { useEffect, useState } from 'react'
import './ListBudget.css'
import api from '../../services/api'


const ListBudget = () => {
    const [budgets, setBudgets] = useState([{
        name: '',
        email: '',
        create: '',
        message: ''
    }])

    const getBudgets = async () => {
        const response = await api.get('/orcamentos/listar-orcamento')
        const budget = response.data.map(item => (
            {
                name: item.nome,
                email: item.email,
                create: item.dataCadastro,
                message: item.message
            }
        ))
        setBudgets(budget)

    }

    useEffect(() => {
        getBudgets()
    }, [])
  return (

    <div className="budgets">
        <h1>Orçamentos:</h1>
        {budgets.map((budgetInfo, index) => (
            <div className="budgetInfos" key={index}>
            <p>Nome: {budgetInfo.name}</p>
            <p>Email: {budgetInfo.email}</p>
            <p>Data do cadastro: {budgetInfo.create}</p>
            <p>Mensagem: {budgetInfo.message}</p>
        </div>
        ))}
        
    </div>
  )
}

export default ListBudget