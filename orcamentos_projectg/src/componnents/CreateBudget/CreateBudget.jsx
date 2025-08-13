import './CreateBudget.css'

const CreateBudget = () => {
    return (
        <div className="container">
            <h1>Cadastro de orçamento:</h1>
            <form>
                <input type="text" placeholder="Nome"/>
                <input type="email" placeholder="Email"/>
                <textarea name="bugdetMessage" rows='8' cols='43' placeholder='Mensagem'></textarea>
                <button>Criar orçamento</button>
            </form>
        </div>

    )
}

export default CreateBudget