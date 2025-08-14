import axios from 'axios'

const api = axios.create({
    baseURL: 'https://application.teste.com.lucas5823.c44.integrator.host/api/'
})

export default api