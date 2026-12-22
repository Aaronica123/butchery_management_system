import { final_ax } from "@/components/axios";
import Head_text, { Child_text, Child_text1,Header } from "@/components/text";
import { Card, Skeleton, Table, Text } from "@radix-ui/themes";
import { connection } from "next/server";
import { Suspense } from "react";
import "@/app/pages/forms/stock/fetch/stock.css"
export default  function Render(){
    return(<>
    <Suspense fallback={
         <div style={{display:"flex",flexDirection:"column",width:"100%",height:"100%",gap:"10px"}}>

            <Skeleton style={{display:"flex",marginTop:"5px"}}>
            <div style={{width:"fit-content",height:"fit-content",display:"flex",flexDirection:"column",gap:"3px"}}>
        <Header>Fetch Purchase</Header>
        <Child_text>View butchery Purchase below</Child_text>
        </div>
            </Skeleton>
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
        <Expenses_Form/>
    </Suspense>
    </>)
} 

async function Expenses_Form() {
    await connection();
    const data=await final_ax.get("/expenses/fetch");
    const fetched=data.data.map((val:{id: 0,rent: 0, wages: 0,
        electricity: 0,
        transport: 0,
        gas: 0,
        packaging: 0,
        water: 0,
        total: 0,
        created: "",
        updated: ""
    })=>Object.values(val)) 
    console.log(data)
    console.log(fetched)

    return(<>
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",gap:"8px"}}>
    <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column",gap:"3px"}}>
    <Header>Fetch Expenses</Header>
    <Child_text>View butchery expenses below</Child_text>
    </div>
    <div className="stock_tc">
        {fetched.map((data:[
        rent: 0, wages: 0,
        electricity: 0,
        transport: 0,
        packaging: 0,
        water: 0,
        total: 0,
        created: "",
        updated: "",
        
        ],key:number)=>
           <Card key={key}
           style={{display:"flex",flexDirection:"column",gap:"8px",border:"solid 1px #742C38"}}
           >
            
           <div style={{display:"flex",flexDirection:"row",width:"100%"}}>
        <div style={{display:"flex",flexDirection:"column",width:"100%"}}>
            <Text size={"6"} style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#282420",display:"flex"}}
            >{new Date(data[7].toUpperCase()).toLocaleDateString("us",{dateStyle:"full"})}</Text>
            <Text size={"1"} 
            style={{fontFamily:"Lora",wordSpacing:"-1.5px",letterSpacing:"1px",color:"#77716B",display:"flex"}}
            >Updated on {data[8].toUpperCase()}</Text>
        </div>
        
        
    </div>
    
    <div style={{display:'flex',flexDirection:"row",width:"100%",justifyContent:"space-between"}}>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Power</Text>
            <Text size={"4"}>{data[0]}</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Package</Text>
            <Text>{data[1]}</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Rent</Text>
            <Text>{data[2]}</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Transport</Text>
            <Text>{data[3]}</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Wages</Text>
            <Text>{data[4]}</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Water</Text>
            <Text>{data[5]}</Text>
        </div>
    </div>
    <div style={{display:"flex",width:"100%",justifyContent:"right",height:"100%",alignItems:"center",gap:"5px"}}>
           <Text size={"2"}  style={{fontFamily:"Inter",color:"#77716B",wordSpacing:"1.7px"}}>Total =</Text>
         
           <Text weight={"bold"} size={"4"}>{data[6]}Ksh</Text> 
        </div>
            </Card>
            )}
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
        <Table.Body>
            {fetched.map((data:[],key:number)=>
            <Table.Row key={key}>
            {data.map((val:""|number,key:number)=>(
            <Table.Cell key={key}>
                <Child_text1>
                {val}
                </Child_text1>
                </Table.Cell>
            ))}
            </Table.Row>
            )}
             <Table.Row style={{position:"absolute",bottom:"1px",display:"flex",width:"100%",borderTop:"2px solid #DEDAD4"}}>
            <Table.Cell style={{width:"100%"}}><Child_text1>1 record</Child_text1></Table.Cell>
            <Table.Cell style={{width:"100%",display:"flex",justifyContent:"right"}}><Child_text1>Amount in Ksh</Child_text1></Table.Cell>
        </Table.Row>
        </Table.Body>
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