"use client"
import { useContext,createContext, useCallback, useEffect, useState } from "react";
import { AuthChildren, AuthValues } from "./types";
import { final_ax } from "./axios";
import { createClient } from "./auth/server";
import Client from "./auth/client";
import { ReactNode } from "react";

const cnt=createContext<AuthValues>({
    loading:true,
    error:false,
    role:null,
    authenticated:false
})

export default function AuthPar({children}:{children:ReactNode}){
    const [role,setrole]=useState({r:null});

    
    useEffect(()=>{
        const fetch=async()=>{
   const res=(await (await Client()).auth.getSession()).data.session?.user.user_metadata?.role;
   console.log("Filter use context")
   console.log(res)
   setrole({r:res})
    }
        fetch()
    },[])
    
    return(
        <>
        <cnt.Provider value={{loading:true,
    error:false,
    role:role.r,
    authenticated:false}}>
        {children}
        </cnt.Provider>
        </>
    )
}

export function useAuth() {
  return useContext(cnt);
}