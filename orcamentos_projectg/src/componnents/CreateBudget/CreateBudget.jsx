import { useRef } from 'react'
import './CreateBudget.css'
import api from '../../services/api'

const CreateBudget = () => {

    const inputName = useRef()
    const inputEmail = useRef()
    const inputMessage = useRef()

    const createBudget = async (e) => {
        e.preventDefault()

        const dados = {
            nome: inputName.current.value,
            email: inputEmail.current.value,
            mensagem: inputMessage.current.value
        }

        try {
            const response = await api.post('/orcamentos', dados)
            alert('Orçamento criado com sucesso')
            console.log(response.data)
        } catch (error) {
            alert('Erro ao criar cadastro')
        }

        inputName.current.value = ''
        inputEmail.current.value = ''
        inputMessage.current.value = '' 
    }
    return (
        <div className="containerForm">
            <h1>Cadastro de orçamento:</h1>
            <form>
                <input ref={inputName} type="text" placeholder="Nome" required/>
                <input ref={inputEmail} type="email" placeholder="Email" required/>
                <textarea ref={inputMessage} name="bugdetMessage" rows='8' cols='43' placeholder='Mensagem' required></textarea>
                <button onClick={createBudget}>Criar orçamento</button>
            </form>
        </div>
    )
}

export default CreateBudget