"use client"

import { client_ax } from "@/components/auth/client_axios";
import { Child_text, Header, Label } from "@/components/text";
import { Card, Text, TextField } from "@radix-ui/themes";
import { useState } from "react"
import "../vendor/vendor.css"
import { useContext } from "react";
import { useAuth } from "@/components/auth";
export default function Create_meat(){
    const v=useAuth();
    console.log(v)
    const[data,setdata]=useState({meat:"",amount:0})
    const change=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const{name,value}=e.target;
        setdata((da)=>({
            ...da,
            [name]:value
        }))

    }
    const submit=async(e:React.ChangeEvent<HTMLFormElement>)=>{
        e.preventDefault();
        console.log(data)
        const da=await client_ax.post("/meat/create",{
            name:data.meat,
            price:Number(data.amount)
        });
        if(da.status==200||da.status==201){
            alert("Meat created");
            return;
        }else{
            console.log(da);
            throw new Error(da.data);
        }
    }
    if(v.role!="admin"){
        return(
            <>
            <p>You have no access</p>
            </>
        )
    }
    return(
        <>
        <div style={{width:"100%",display:'flex',flexDirection:"column",height:"fit-content",gap:"10px"}}>
        
        <div style={{width:"100%",display:'flex',flexDirection:"column",height:"fit-content",gap:"1px"}}>
            <Header>Create Meat</Header>
            <Child_text>Create meat using the following form</Child_text>
        </div>
        <form onSubmit={submit}>
            <Card size={"2"} className="card">
            <div style={{width:"100%",gap:'3px',display:'flex',flexDirection:"column",height:"fit-content"}}>
            <Label>Meat name</Label>  
           
            <TextField.Root size={"3"} variant="surface" color="plum" 
                          type="text" value={data.meat} name="meat" required onChange={change}
              style={{width:"100%",fontFamily:"Inter"}}></TextField.Root>
              
            </div>
            <div style={{width:"100%",gap:'3px',display:'flex',flexDirection:"column",height:"fit-content"}}>
            <Label>Amount</Label>  
            <TextField.Root size={"3"} variant="surface" color="plum" 
                          type="number" value={data.amount} name="amount" onChange={change} 
            required
              style={{width:"100%",fontFamily:"Inter"}}></TextField.Root>
            </div>
            <button type="submit"
             style={{width:"100%",padding:"5px",borderRadius:"5px",border:"1px solid black",cursor:"pointer",background:"#742C38"}}>
                <Text style={{color:"white"}}>Create</Text>
                
             </button>
            </Card>
        </form>
        </div>
        </>
    )
}