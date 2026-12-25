"use client";
import { useState } from "react"
import { Card, Select, Theme,TextField,Text,Spinner } from "@radix-ui/themes";
import Head_text, { Child_text1,Child_text, Label,Header } from "@/components/text";
import "../vendor/vendor.css"
import { client_ax } from "@/components/auth/client_axios";
import { useAuth } from "@/components/auth";
import { toast } from "sonner";
import { SquareExclamationPoint } from "lucide-react";
export default function Stock_form(){
    const v=useAuth()
    const [form,setform]=useState({wasted:0,received:0,sold:0,transfered:0,date:""})
    const[meat,setmeat]=useState({meat:""})
    const[load,setload]=useState(false)
    const change=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const{name,value}=e.target;
        console.log(form)
        setform((data)=>({
            ...data,
            [name]:value
        }))
    }
    const meat_change=(e:React.ChangeEvent<HTMLSelectElement>)=>{
        const{name,value}=e.target;
        setmeat((data)=>({
            ...data,
            [name]:value
        }))
    }
    const submit=async()=>{
        try {
            setload(true)
        
        console.log(form)
        console.log(meat)
        if(meat.meat.length<=0){
            setload(false)
            return       toast(
        <div style={{display:"flex",flexDirection:"row",alignItems:"center",gap:"10px"}}>
            
  <SquareExclamationPoint color="#742C38"></SquareExclamationPoint>        
  <div style={{width:"fit-content",display:"flex",flexDirection:"column"}}>
    Missing data
    <Child_text>Meat must be selected</Child_text>
  </div>
  </div>,{position:"top-right",action:{label:"Close",onClick:()=>{}},actionButtonStyle:{background:"#D6C9C0",color:"#742C38",},style:{background:"#FAF9F6",border:"1px solid #DEDAD4"

    ,boxShadow:  
  "0 2px 4px rgba(43, 52, 55, 0.05),0 5px 12px rgba(43, 52, 55, 0.09),  0 5px 12px rgba(43, 52, 55, 0.09)"
  }});

        }
        const data=await client_ax.post("/main-branch/create",{
            transfered:Number(form.transfered),
            received:Number(form.received),
            sold:Number(form.sold),
            wasted:Number(form.wasted),
            created:(form.date),
            meat:meat.meat
        })
        console.log(data)
        if(data.status==200||data.status==201){
            alert("Created stock successfully")
            setload(false)
            setform({wasted:0,received:0,sold:0,transfered:0,date:""})
            return;
        }

        else{
            console.log("STatus is")
            setload(false)
            console.log(data.status)
            throw new Error(data.data);
        }
        } catch (error) {
            setload(false)
            console.log("error is "+error);
            console.log(error)
            alert("An error occured")
        }
    }
return(

<>
<div style={{width:"100%",display:'flex',flexDirection:"column",height:"fit-content",gap:"10px"}}>

<div style={{width:"100%",display:'flex',flexDirection:"column",height:"fit-content",gap:"1px"}}>
    <Header>Create Stock</Header>
    <Child_text>Create stock using the following form</Child_text>
</div>
<Card size={"2"} className="card">
<div style={{width:"100%",gap:'3px',display:'flex',flexDirection:"column",height:"fit-content"}}> 
<Label>Select Meat</Label>    
<select name="meat" onChange={meat_change} style={{width:"100%",padding:"5px"}}>
    <option value="">Choose Meat</option>
    <option value={"beef"}>Beef</option>
    <option value={"chicken"}>Chicken</option>
    <option value={"pork"}>Pork</option>
    <option value={"goat"}>Goat</option>
    <option value={"liver"}>Liver</option>
</select>
</div>
<div style={{width:"100%",gap:'3px',display:'flex',flexDirection:"column",height:"fit-content"}}>

<Label>Select Date</Label>
<TextField.Root size={"3"} variant="surface" color="plum" 
               name="date" value={form.date} placeholder="Enter meat amount" type="date" onChange={change}
  style={{width:"100%",fontFamily:"Inter"}}></TextField.Root>
{/* <input name="sold" value={form.sold} placeholder="Enter value" type="number" onChange={change}></input> */}
</div>
<div style={{width:"100%",gap:'3px',display:'flex',flexDirection:"column",height:"fit-content"}}>

<Label>Closing Meat</Label>
<TextField.Root size={"3"} variant="surface" color="plum" 
               name="sold" value={form.sold} placeholder="Enter meat amount" type="number" onChange={change}
  style={{width:"100%",fontFamily:"Inter"}}></TextField.Root>
{/* <input name="sold" value={form.sold} placeholder="Enter value" type="number" onChange={change}></input> */}
</div>

<div style={{width:"100%",gap:'3px',display:'flex',flexDirection:"column",height:"fit-content"}}>
<Label>Transfered Meat</Label>    

<TextField.Root size={"3"} variant="surface" color="plum" 
               name="transfered" onChange={change} value={form.transfered} placeholder="Enter value" type="number"
  style={{width:"100%",fontFamily:"Inter"}}></TextField.Root>

</div>
<div style={{width:"100%",gap:'3px',display:'flex',flexDirection:"column",height:"fit-content"}}>
<Label>Wasted Meat</Label>
<TextField.Root size={"3"} variant="surface" color="plum" 
              name="wasted" onChange={change} value={form.wasted} placeholder="Enter value" type="number"
  style={{width:"100%",fontFamily:"Inter"}}></TextField.Root>
{/* <input name="wasted" onChange={change} value={form.wasted} placeholder="Enter value" type="number"></input> */}
</div>
{v.role=="admin"?
<div style={{width:"100%",gap:'3px',display:'flex',flexDirection:"column",height:"fit-content"}}>
<Label>Received Meat</Label>

<TextField.Root size={"3"} variant="surface" color="plum" 
               name="received" onChange={change} value={form.received} placeholder="Enter value" type="number"
  style={{width:"100%",fontFamily:"Inter"}}></TextField.Root>
</div>
:""}
<div style={{width:"100%",display:"flex"}}>
    <button
    type="button" onClick={submit}
    style={{width:"132px",padding:"5px",borderRadius:"5px",border:"1px solid black",cursor:"pointer",background:load?"none":"#742C38"}}>
        {load?
        <div style={{display:'flex',flexDirection:"row",justifyContent:"center",alignItems:"center", gap:"5px"}}>
        <Spinner></Spinner>
      <Text size={"3"} weight={"medium"} style={{fontFamily:"Inter",color:"black"}}>
Submitting

      </Text>
      </div>:
        <Text style={{color:"white"}}>Submit</Text>
}
    </button>
  </div>
{/* <button onClick={submit} type="button">Submit</button> */}
</Card>
</div>
</>)
}