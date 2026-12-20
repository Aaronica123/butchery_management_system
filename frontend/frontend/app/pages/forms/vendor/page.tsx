"use client"

import { Child_text, Header, Label } from "@/components/text";
import { Card, Progress, Select, Text, TextField } from "@radix-ui/themes";
import { Beef, CircleDollarSign, User, UserPlus } from "lucide-react";
import { useState } from "react"
import { useMemo } from "react";
import "./vendor.css"
import { client_ax } from "@/components/auth/client_axios";
import { useAuth } from "@/components/auth";
export default function Create_Vendor(){
    

    const[data,setdata]=useState({first_name:"",last_name:"",amount:0})
    const [meat,setmeat]=useState("Beef")
    const v=useAuth()
    
    const input_change=(e:React.ChangeEvent<HTMLInputElement>)=>
        {
            const{name,value}=e.target;
            setdata((data)=>({
                ...data,
                [name]:value
            }))
            console.log(meat)
    }
    const create=async(e:React.ChangeEvent<HTMLFormElement>)=>{
        try{
            e.preventDefault();
        const res=await client_ax.post("/vendor/create",{
            first_name:data.first_name,
            last_name:data.last_name,
            amount:Number(data.amount),
            meat:meat.toLowerCase()
        });
        console.log(res)
        if(res.status==200||res.status==201){
            alert("Created Vendor");
            return;
        }else{
            alert("an error occured");
            console.log(res);
            return;
        }
        }catch(error){
            console.log(error);
            alert("An error occured")
            return;
        }
    }
    const t=useMemo(()=>{
        const count=25;
        const d=Object.values(data).filter((v)=>{
            if(typeof(v)=="number"&&v>0){
                return v;
            }else if(String(v).length>0){
                return v;
            }
            }).length;
        console.log(d)
        
        if(d==0){
            return count;
        }else if(d==1){
            return 50;
            
        }else if(d==2){
            return 75;
        }else if(d==3){
            return 100;
        }
    },[data])
    if(v.role!="admin"){
        return(
            <>
            <p>You have no access</p>
            </>
        )
    }
    return(
        <>
        <div style={{display:"flex",flexDirection:"column",width:"100%",height:"100%"}}>

       <div style={{width:"100%",display:'flex',flexDirection:"column",height:"fit-content",gap:"1px"}}>
           <Header>Create Vendor</Header>
           <Child_text>Create Vendor using teh form below</Child_text>
       </div>
        <form onSubmit={create} style={{display:"flex",flexDirection:"column",gap:"5px"}}>
            
            <Card className="card">
                <div style={{display:'flex',flexDirection:'column',gap:"3px"}}>
                <div style={{width:"100%",display:"flex",justifyContent:'center',alignItems:'center'}}>
                <Text size={"5"} weight={"medium"}>Create Vendor Form</Text>
                </div>
                <div className="progress">
            <Child_text>Form Completion Tracker</Child_text>    
            <Text size={"2"}  style={{color:"#77716B",display:"flex",marginLeft:t==100?"0":"15px",justifyContent:"right",width:t==25?"25%":t==50?"50%":t==75?"75%":t==100?"100%":"0%"}}>{t}%</Text>
            <Progress  color={t==25?"red":t==50?"orange":t==75?"yellow":"green"} value={t}></Progress>
            </div>
            </div>
            <div style={{marginTop:"10px",width:'100%',height:"fit-content",display:'flex',flexDirection:"column",gap:"10px"}}>
                <div style={{width:"100%",display:"flex",flexDirection:"column"}}>
                <Label>First Name</Label>
                <TextField.Root size={"3"} style={{}} 
                type="text" required
                value={data.first_name} onChange={input_change} name="first_name">
                    <TextField.Slot>
                    <User></User>
                    </TextField.Slot>    
                </TextField.Root>
                </div>
                <div style={{width:"100%",display:"flex",flexDirection:"column"}}>
                <Label>Last Name</Label>
                <TextField.Root size={"3"} style={{}}
                type="text" required
                 placeholder="George"
                value={data.last_name} onChange={input_change} name="last_name"
                >
                    <TextField.Slot>
                    <User></User>
                    </TextField.Slot>    
                </TextField.Root>
                </div>
                <div style={{width:"100%",display:"flex",flexDirection:"column"}}>
                <Label>Amount</Label>
                <TextField.Root size={"3"} style={{}}
                type="number"
                required
                placeholder="Enter amount"
                value={data.amount} onChange={input_change} name="amount"
                >
                    <TextField.Slot>
                    <CircleDollarSign></CircleDollarSign>
                    </TextField.Slot>    
                </TextField.Root>
                </div>
                <div style={{width:"100%",display:"flex",flexDirection:"column"}}>
                <Label>First Name</Label>
                <Select.Root value={meat} onValueChange={setmeat} size={"3"} required>
                    
                    <Select.Trigger>
                       <div style={{display:"flex",flexDirection:"row",gap:"10px",alignItems:"center"}}>
                        <Beef/>
                        {meat=="Beef"?"Beef":meat=="Goat"?"Goat":meat=="Chicken"?"Chicken":"Pork"}
                        </div>
                    </Select.Trigger>
                    <Select.Content>
                       
                        <Select.Item value="Beef"> Beef</Select.Item>
                        <Select.Item value="Goat">Goat</Select.Item>
                         <Select.Item value="Chicken">Chicken</Select.Item>
                        <Select.Item value="Pork">Pork</Select.Item>
                    </Select.Content>
                </Select.Root>
                </div>
                </div>
                <button type="submit" style={{width:"100%",display:"flex",flexDirection:"row",justifyContent:"center"
                    ,alignItems:"center",gap:"8px",background:"#742C38",
                    padding:"5px",borderRadius:"5px",border:"1px solid black",cursor:"pointer",marginTop:"20px"
                }}>
                    <UserPlus size={"20px"} color="#FFFFFF"></UserPlus>
                    <Text style={{color:"#FFFFFF",letterSpacing:"1px"}}>
                    Create Vendor
                    </Text></button>

            </Card>
        </form>
         </div>
        </>
    )
}