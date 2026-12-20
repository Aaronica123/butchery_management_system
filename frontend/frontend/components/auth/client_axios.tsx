"use client"
import Client from "./client"
import axios from "axios"
const ax1=axios.create({
    baseURL:`${process.env.NEXT_PUBLIC_BACKEND_URL}/api`||"http://backend:3001/api",
    headers:{
        "Content-Type":"application/json"
    },
    withCredentials:true,
    
})
ax1.interceptors.request.use(async(data)=>{
    const da=(await Client()).auth.getSession()
    const res=(await da).data.session?.access_token
    console.log(res)
    data.headers.Authorization=res
    return data;
})
export const client_ax=ax1