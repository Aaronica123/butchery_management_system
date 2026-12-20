import axios from "axios"
import { val } from "./supabase"
import { createClient } from "./auth/server"
const ax=axios.create({
    baseURL:`${process.env.NEXT_PUBLIC_BACKEND_URL}/api`||"http://backend:3001/api",
    headers:{
        "Content-Type":"application/json"
    },
    withCredentials:true,
    
})
ax.interceptors.request.use(async(data)=>{
    const da=(await createClient()).auth.getSession()
    const res=(await da).data.session?.access_token
    console.log(res)
    data.headers.Authorization=res
    return data;
})
export const final_ax=ax