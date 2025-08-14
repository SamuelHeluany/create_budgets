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
        const budget = response.data.map(item => {
            const date = new Date(item.dataCadastro);
            const formattedDate = date.toLocaleDateString('pt-BR'); // Formato: DD/MM/AAAA

            return {
                name: item.nome,
                email: item.email,
                create: formattedDate,
                message: item.mensagem
            }
        })
        setBudgets(budget)

        console.log(budget)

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