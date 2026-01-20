import axios from "axios"

const axiosInstance = axios.create({
    baseURL: "https://blood-donation-server-omega-neon.vercel.app"
})


const useAxios = () => {
   return axiosInstance;
}

export default useAxios;