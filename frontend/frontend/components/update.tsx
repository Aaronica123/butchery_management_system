"use client"

import { Select, Text, TextField } from "@radix-ui/themes"
import { Slabo_13px } from "next/font/google"
import { useState } from "react"
import { createPortal } from "react-dom"
import { Label } from "./text"
import { client_ax } from "./auth/client_axios"
import "../app/pages/forms/purchase_fetch/pg.css"
export default function Update({ items }: { items: [
        id: 0,first_name: "",last_name: "",
        meat: "",
        quantity: 0,
        total_cost: 0,
        total_paid: 0,
        balance: 0,
        status: "",
        created: "",
        completed: ""
       ] }) {
  const [act, setAct] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Portals only work after hydration
 

  const display = () => {
    setAct(true)
    setMounted(true)
    console.log(items)
  }
  const [state,setstate]=useState({select:""})
  const[total,settotal]=useState({total:0})
  const track=(e:React.ChangeEvent<HTMLSelectElement>)=>{
    const{value,name}=e.target;
    setstate((data)=>({
        ...data,
        [name]:value
    }))
    if(value=="paid"){
        console.log(items)
        settotal({total:Number(items[5])})
    }else{
        settotal({total:0})
    }
    console.log(state)
  }
  const upd_total=(e:React.ChangeEvent<HTMLInputElement>)=>{
    const{name,value}=e.target;
    settotal((data)=>({
        ...data,
        [name]:Number(value)
    }))
    
    console.log(total)
  }

  const update=async()=>{
    const data=await client_ax.put('/purchase/update',{
        cost:Number(items[5]),
        paid:total.total,
        created:items[9],
        meat_type:items[3],
        state:state.select,
        balance:Number(items[7])

    })
    if(data.status==200||data.status==201){
        alert("updated");return;

    }else{
        alert("an error occured")
        console.log(data.data);
        return;
    }
  }

  const overlay = act ? (
    <>
      {/* Backdrop */}
      <div
        onClick={() => setAct(false)}
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9996,
          background: "rgba(0,0,0,0.15)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        }}
      />
      {/* Modal content */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9997,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          gap: 12,
          
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
        }}
      >
        <div
        >
        <form style={{background:"#FFFFFF",padding:"10px",width:"300px",borderRadius:"10px",display:"flex",flexDirection:"column",gap:"10px"}}> 
       <div>
        <Label>Choose Payment </Label>
        <select style={{background:"#FFFFFF",border:"solid 1px black",padding:'3px',borderRadius:"2px",width:"100%",display:'flex'}} onChange={track} name="select">
            <option style={{width:"fit-content",display:"flex"}} value={""}>Select a payment</option>
            <option value={"paid"}>Full Payment</option>
            <option value={"partial"}>Partial Payment</option>
        </select>
        </div>
        {state.select=="paid"?
        <div>
        <Label>Amount</Label>
                <TextField.Root size={"3"} variant="surface" color="plum"
                              type="number" onChange={upd_total} readOnly placeholder={String(total.total)} value={total.total} name="total" required
                  style={{width:"100%",fontFamily:"Inter",padding:'3px',borderRadius:"5px"}}></TextField.Root>
                  
        </div>
         :
         state.select=="partial"?
         <div>
        <Label>Amount</Label>
                <TextField.Root size={"3"} variant="surface" color="plum"
                              type="number" onChange={upd_total} value={total.total} name="total" required
                  style={{width:"100%",fontFamily:"Inter",padding:'3px',borderRadius:"5px"}}></TextField.Root>
                
        </div>
         
       :""
         }
         <div style={{display:"flex",flexDirection:"column",gap:"5px",marginTop:"10px"}}>
         <button type="button" onClick={update} style={{background:"#742C38",color:"#FFF9F0",borderRadius:'5px',padding:"3px"}}>
            <Text size={"6"} weight={"medium"} style={{fontFamily:"Inter",fontSize:"18px",color:"#FFF9F0",letterSpacing:"1px"}}>
                        Update
            </Text>
         </button>
        <button type="button" 
        style={{border:"solid 1px #6B5E56",borderRadius:'5px',padding:"3px"}}
        onClick={() => setAct(false)}>
            <Text size={"6"} weight={"medium"} style={{fontFamily:"Inter",fontSize:"18px",color:"#6B5E56" }}>
                       Cancel
            </Text>

        </button>
        </div>
        </form>   
        </div>
      </div>
    </>
  ) : null

  return (
    <>
      <button onClick={display} className="up">
        
        <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter",color:"#742C38" }}>
                        Update
                    </Text>
                    
        </button>
      {mounted && overlay ? createPortal(overlay, document.body) : null}
    </>
  )
}