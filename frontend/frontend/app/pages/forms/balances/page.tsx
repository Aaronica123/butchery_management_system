import { final_ax } from "@/components/axios";
import Head_text, { Child_text, Child_text1,Header } from "@/components/text";
import { Badge, Card, Skeleton, Table, Text } from "@radix-ui/themes";
import { connection } from "next/server";
import { Suspense } from "react";
import "@/app/pages/forms/stock/fetch/stock.css"
import { createClient } from "@/components/auth/server";
import { ArrowBigDownDash, ArrowBigUpDash, TrendingDown, TrendingUp } from "lucide-react";
export default  function Render(){
    return(<>
    <Suspense fallback={
          <div style={{display:"flex",flexDirection:"column",width:"100%",height:"100%",gap:"10px"}}>

        
            <div style={{width:"fit-content",height:"fit-content",display:"flex",flexDirection:"column",gap:"3px"}}>
        <Header>View Balances</Header>
    <Child_text>View butchery balances below</Child_text>
        </div>
           
            <Skeleton style={{display:"flex",marginTop:"5px"}}>
                 
            <Card style={{display:"flex",flexDirection:"column",gap:"10px",height:"150px"}}>
            </Card>
            
            </Skeleton>
            <Skeleton style={{display:"flex",marginTop:"5px"}}>
                 
            <Card style={{display:"flex",flexDirection:"column",gap:"10px",height:"150px"}}>
            </Card>
            
            </Skeleton>
            <Skeleton style={{display:"flex",marginTop:"5px"}}>
                 
            <Card style={{display:"flex",flexDirection:"column",gap:"10px",height:"150px"}}>
            </Card>
            
            </Skeleton>
            
        </div>

    }>
        <Balances/>
    </Suspense>
    </>)
} 

async function Balances() {
    await connection();

const { data } = await (await createClient())
  .schema("butchery_schema")
  .from("new_view1")
  .select("stock_total,sales_total,diff,dt,td,expenses_sum")
  .order("dt", { ascending: false });


    const fetched=data?.map((v:{stock_total:0,sales_total:0,diff:0,dt:""
        ,td:0,expenses_sum:0
    })=>Object.values(v));
    console.log(fetched)
    
    console.log(data)
    

    return(<>
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",gap:"8px"}}>
    <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column",gap:"3px"}}>
    <Header>View Balances</Header>
    <Child_text>View butchery balances below</Child_text>
    </div>
    <div className="stock_tc">
        {fetched?.map((v,key:number)=>(
            <Card key={key}
           style={{display:"flex",flexDirection:"column",gap:"8px",border:"solid 1px #742C38"}}
           >
            <div style={{display:"block"}}>
        <Text size={"1"} weight={"light"} style={{display:"flex"}}>Created {
    new Date(v[3].toString().toUpperCase()).toLocaleDateString("us",{dateStyle:"full"})
    }</Text>
    </div>
        <div style={{display:"flex",flexDirection:"row",width:"100%"}}>
        <div style={{display:"flex",flexDirection:"column",width:"100%"}}>
            <Text size={"6"}  style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#282420",display:"flex"}}
            >
                 {Number(v[2])} Ksh
            </Text>
             
            
            
        </div>
        <div style={{display:"flex",flexDirection:"column",width:"fit-content",}}>
            <Badge color={Number(v[2])>0?"red":Number(v[2])==0?"orange":"green"}>
                {Number(v[2])>0?
                <TrendingDown></TrendingDown>
                :Number(v[2])==0?0:
                <TrendingUp></TrendingUp>}
            </Badge>
        </div>
        
    </div>
    
    <div style={{display:'flex',flexDirection:"row",width:"100%",justifyContent:"space-between"}}>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Stock</Text>
            <Text size={"4"}>{v[0]}</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Sales</Text>
            <Text  size={"4"} >{v[1]}</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Transfered</Text>
            <Text size={"4"}>{v[4]}</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Expenses</Text>
            <Text  size={"4"} >{v[5]}</Text>
        </div>
        
    </div>
    <Text size={"1"} 
            style={{fontFamily:"Lora",wordSpacing:"0.5px",color:"#77716B",display:"flex"}}
            >Prices are in Ksh</Text>
            </Card>
        ))}
    
    </div>
    <div className="stock_td">
    <Table.Root variant="surface" size={"2"} style={{borderRadius:"5px",display:"flex",height:"100%"}}>
        <Table.Header>
            <Table.Row style={{background:"#F5ECEE",borderBottom:"#DEDAD4"}}>
                
            <Table.Cell>
                <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>
                ID
                </Text></Table.Cell>
            <Table.Cell>rent</Table.Cell>
            <Table.Cell>wages</Table.Cell>
            <Table.Cell>electricity</Table.Cell>
            <Table.Cell>transport</Table.Cell>
            <Table.Cell>gas</Table.Cell>
            <Table.Cell>packaging</Table.Cell>
            <Table.Cell>water</Table.Cell>
            <Table.Cell>total</Table.Cell>
            <Table.Cell>created</Table.Cell>
            <Table.Cell>updated</Table.Cell>
            </Table.Row>
        </Table.Header>
        
    </Table.Root>
    </div>
    </div>
    {/* <table>
        <thead>
            <tr>
            <th>id</th>
            <th>rent</th>
            <th>wages</th>
            <th>electricity</th>
            <th>transport</th>
            <th>gas</th>
            <th>packaging</th>
            <th>water</th>
            <th>total</th>
            <th>created</th>
            <th>updated</th>
            </tr>
        </thead>
        <tbody>
            {fetched.map((data:[],key:number)=>
            <tr key={key}>
            {data.map((val:""|number,key:number)=>(
            <Table.Cell key={key}>{val}</td>
            ))}
            </tr>
            )}
        </tbody>
    </table> */}
    </>)
}