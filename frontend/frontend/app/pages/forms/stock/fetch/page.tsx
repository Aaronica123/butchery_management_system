import { final_ax } from "@/components/axios";
import Head_text, { Child_text1,Child_text,Header } from "@/components/text";
import { Badge, Card, Table, Text } from "@radix-ui/themes";
import { connection } from "next/server";
import { Suspense } from "react";
import "./stock.css"
async function Fetch_Stock(){
await connection();
let final=[]
const data=await final_ax.get("/main-branch/fetch");
    if(data.status==200||data.status==201){
        const fetched=data.data.map((val:{id: 0, meat: "",received:0,wasted: 0,transfered: 0,sold: 0,
        closing: 0,
        opening: 0,
        created: ""
    })=>Object.values(val));
    final=fetched;
    }
    console.log(final);
    return(
<>

<div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",gap:"8px"}}>
<div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column",gap:"3px"}}>
<Header>Fetch Stock</Header>
<Child_text>View butchery stock below</Child_text>
</div>
<div className="stock_tc">

        {final.map((data:[id: 0, meat: "",received:0,wasted: 0,transfered: 0,sold: 0,
        closing: 0,
        opening: 0,
        created: "",
        amount:0,total:0],key:number)=>(
    
       <Card key={key} style={{display:"flex",flexDirection:"column",gap:"8px",border:"solid 1px #742C38"}}>
    <div style={{display:"block"}}>
        <Text size={"1"} weight={"light"} style={{display:"flex"}}>Created {new Date(data[8]).toLocaleDateString("us",{day:"numeric",month:"numeric",year:"numeric"})}</Text>
    </div>
    <div style={{display:"flex",flexDirection:"row",width:"100%"}}>
        <div style={{display:"flex",flexDirection:"column",width:"100%"}}>
            <Text size={"6"} style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#282420",display:"flex"}}
            >{data[1].toUpperCase()}</Text>
            <Text size={"1"} 
            style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#77716B",display:"flex"}}
            >Price Per Kg {data[9]} Ksh</Text>
        </div>
        <div style={{display:"flex",width:"100%",justifyContent:"right",height:"100%",alignItems:"center"}}>
           <Text weight={"bold"} size={"4"}>{data[10]} Ksh</Text> 
        </div>
    </div>
    <div style={{display:'flex',flexDirection:"row",width:"100%",justifyContent:"space-between"}}>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Restock</Text>
            <Text size={"4"}>{data[2]} kg</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Waste</Text>
            <Text>{data[3]} kg</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Transfered</Text>
            <Text>{data[4]} kg</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Sold</Text>
            <Text>{data[5]} kg</Text>
        </div>
        <div style={{display:"flex",flexDirection:"column"}}>
            <Text size={"2"}  style={{fontFamily:"Inter",color:"#742C38",wordSpacing:"1.7px"}}>Closing</Text>
            <Text>{data[6]} kg</Text>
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
            <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>ID</Text>
            </Table.Cell>
           <Table.Cell> <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>Meat</Text></Table.Cell>
            <Table.Cell> <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>Received</Text></Table.Cell>
            <Table.Cell> <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>Wasted</Text></Table.Cell>
            <Table.Cell> <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>Transfered</Text></Table.Cell>
            <Table.Cell> <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>Sold</Text></Table.Cell>
            <Table.Cell> <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>Closing</Text></Table.Cell>
            <Table.Cell> <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>Opening</Text></Table.Cell>
            <Table.Cell> <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>Closing</Text></Table.Cell>
    </Table.Row >
    </Table.Header> 
    <Table.Body style={{border:"#DEDAD4 1px solid",background:"#FFFFFF"}}>
        {final.map((data:[],key:number)=>(
    
        <Table.Row style={{borderBottom:"#DEDAD4"}} key={key}>
    {data.map((val:""|number,key:number)=>(
    //    <td key={key}>{val}</td>
       <Table.Cell key={key}>
                <Child_text1>{val}</Child_text1>
        </Table.Cell> 
    ))}
    </Table.Row>
))}
        {/* <Table.Row style={{borderBottom:"#DEDAD4"}}>
            <Table.Cell>
                <Child_text1>ID</Child_text1>
                </Table.Cell>
            <Table.Cell><Child_text1>Meat</Child_text1></Table.Cell>
            <Table.Cell>Received</Table.Cell>
            <Table.Cell>Wasted</Table.Cell>
            <Table.Cell>Transfered</Table.Cell>
            <Table.Cell>Sold</Table.Cell>
            <Table.Cell>Closing</Table.Cell>
            <Table.Cell>Opening</Table.Cell>
            <Table.Cell>Closing</Table.Cell>
        </Table.Row> */}
        <Table.Row style={{position:"absolute",bottom:"1px",display:"flex",width:"100%",borderTop:"2px solid #DEDAD4"}}>
            <Table.Cell style={{width:"100%"}}><Child_text1>1 record</Child_text1></Table.Cell>
            <Table.Cell style={{width:"100%",display:"flex",justifyContent:"right"}}><Child_text1>All quantities in kilograms</Child_text1></Table.Cell>
        </Table.Row>
    </Table.Body>
</Table.Root>
</div>
</div>
{/* <table>
    <thead>
        <tr>
            <th>ID</th>
            <th>Meat</th>
            <th>Received</th>
            <th>Wasted</th>
            <th>Transfered</th>
            <th>Sold</th>
            <th>Closing</th>
            <th>Opening</th>
            <th>Closing</th>
        </tr>
    </thead>
    <tbody>
{final.map((data:[],key:number)=>(
    <tr key={key}>
    {data.map((val:""|number,key:number)=>(
       <td key={key}>{val}</td> 
    ))}
    </tr>
))}

        
         <tr>
         <td>ID</td>
            <td>Meat</td>
            <td>deceived</td>
            <td>Wasted</td>
            <td>Tdansfeded</td>
            <td>Sold</td>
            <td>Closing</td>
            <td>Opening</td>
            <td>Closing</td>
            </tr>
    </tbody>
</table> */}
</>
    )
}

export default function Page() {
  return (
    <Suspense fallback={<p>Loading stock...</p>}>
      <Fetch_Stock />
    </Suspense>
  );
}