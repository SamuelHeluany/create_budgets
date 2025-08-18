import { useEffect, useState } from 'react'
import './ListBudget.css'
import api from '../../services/api'


const ListBudget = () => {
    const [budgets, setBudgets] = useState([{
        id: '',
        name: '',
        email: '',
        create: '',
        message: ''
    }])

    const getBudgets = async () => {
        const response = await api.get('/orcamentos/listar-orcamento')
        const budget = response.data.map(item => {
            const date = new Date(item.dataCadastro);
            const formattedDate = date.toLocaleDateString('pt-BR');

            return {
                id: item.id,
                name: item.nome,
                email: item.email,
                create: formattedDate,
                message: item.mensagem
            }
        })
        setBudgets(budget)
        getBudgets()
    }

    const deleteBudget = async (id) => {
        await api.delete(`/orcamentos/${id}`)
        getBudgets()
    }

    useEffect(() => {
        getBudgets()
    }, [])
    return (
        <>
            {budgets.length > 0 ?
                (
                    <div className="budgets">
                        <h1>Orçamentos:</h1>
                        {budgets.map((budgetInfo) => (
                            <div className="budgetInfos" key={budgetInfo.id}>
                                <p>Nome: {budgetInfo.name}</p>
                                <p>Email: {budgetInfo.email}</p>
                                <p>Data do cadastro: {budgetInfo.create}</p>
                                <p>Mensagem: {budgetInfo.message}</p>
                                <button onClick={() => deleteBudget(budgetInfo.id)}>DELETAR ORÇAMENTO</button>
                            </div>

                        ))}
                    </div>
                )
                :

                (
                    <></>
                )
            }
        </>

    )
}

export default ListBudget