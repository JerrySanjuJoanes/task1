import axios from 'axios'

const api = axios.create({
    baseURL:'https://dummyjson.com/todos'
})

export const useAPI = () => {
    const get = async (url:string) =>{
        try{
            const response = await api.get(url)
            return response.data
        }
        catch(error){
            console.error('Error fetching data:', error)
            throw error
        }
    }

    const post = async (url:string,payload:any) =>{
        try{
            const response = await api.post(url,payload)
            return response.data
        }
        catch(error){
            console.error('Error posting data:', error)
            throw error
        }
    }

    return {get,post}
}