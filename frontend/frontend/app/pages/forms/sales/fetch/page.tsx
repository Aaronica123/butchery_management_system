import { final_ax } from "@/components/axios";
import { Child_text1,Child_text,Header } from "@/components/text";
import Head_text from "@/components/text";
import { Card, Table, Text } from "@radix-ui/themes";
import { connection } from "next/server";
import { Suspense } from "react";
import "@/app/pages/forms/stock/fetch/stock.css"

export default function Render(){
    return(<>
    <Suspense fallback={<p>Fetching Sales</p>}>
    <Fetch/>
    </Suspense>
    </>)
}
async function Fetch(){
    await connection();
    const data=await final_ax.get("/sales/fetch");
    const fetched=data.data.map((val:{id:number,cash:number,mpesa:number,total:number,created:"",transfered:number})=>Object.values(val))

    return(<>
     <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",gap:"8px"}}>
        <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column",gap:"3px"}}>
        <Header>Fetch Sales</Header>
        <Child_text>View butchery Sales below</Child_text>
        </div>

   <div className="stock_tc">
    {fetched.map((v:[
        cash:number,mpesa:number,total:number,created:"",transfered:number
    ],key:number)=>(
    <Card key={key} 
    style={{display:"flex",flexDirection:"column",gap:"8px"}}>
     <div style={{display:"block"}}>
        <Text size={"1"} weight={"light"} style={{display:"flex"}}>Created {
    new Date(v[4].toString().toUpperCase()).toLocaleDateString("us",{dateStyle:"full"})
    }</Text>
    </div>
        <div style={{display:"flex",flexDirection:"row",width:"100%",marginBottom:"-5px"}}>
            
        <div style={{display:"flex",flexDirection:"column",width:"100%"}}>
            
            <Text size={"6"} style={{fontFamily:"Lora",wordSpacing:"1.7px",color:"#282420",display:"flex"}}
            >{v[3]} Ksh</Text>
            </div>
       
    </div>
        <div style={{display:'flex',flexDirection:"row",width:"100%",justifyContent:"space-between"}}>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Cash</Text>
            <Text size={"4"}>{v[0]} Ksh</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Mpesa</Text>
            <Text>{v[1]} Ksh</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Transfered</Text>
            <Text>{v[2]} Ksh</Text>
        </div>
    </div>
        
    </Card>   
     ))}     
    </div>    
    <div className="stock_td">
    <Table.Root variant="surface" size={"2"} style={{borderRadius:"5px",display:"flex",height:"100%"}}>
        <Table.Header>
            <Table.Row style={{background:"#F5ECEE",borderBottom:"#DEDAD4"}}>
                <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>ID</Text></Table.Cell>
                              <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>Cash</Text></Table.Cell>
               <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>Mpesa</Text></Table.Cell>
                <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>Total</Text></Table.Cell>
               <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>Created</Text></Table.Cell>
             </Table.Row>
        </Table.Header>
        <Table.Body>
            {fetched.map((data:[],key:number)=>(
                    <Table.Row key={key}>
                    <Table.Cell>{key+1}</Table.Cell>    
                    {data.map((val:number|string,key:number)=>(
                        <Table.Cell key={key}>
                            <Child_text1>
                            {val}
                            </Child_text1></Table.Cell>
                    ))}
                    </Table.Row>
                ))}
                <Table.Row style={{position:"absolute",bottom:"1px",display:"flex",width:"100%",borderTop:"2px solid #DEDAD4"}}>
            <Table.Cell style={{width:"100%"}}><Child_text1>1 record</Child_text1></Table.Cell>
            <Table.Cell style={{width:"100%",display:"flex",justifyContent:"right"}}><Child_text1>Amount in Ksh</Child_text1></Table.Cell>
        </Table.Row>
        </Table.Body>
    </Table.Root>
    </div>
     </div>
    </>)
}