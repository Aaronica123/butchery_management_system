import { final_ax } from "@/components/axios";
import { Child_text1,Header,Child_text, Label } from "@/components/text";
import { Badge, Card, Skeleton, Table, Text } from "@radix-ui/themes";
import { connection } from "next/server";
import { Suspense } from "react";
import "./pg.css"
import Update from "@/components/update";
import { createClient } from "@/components/auth/server";
export default function Rend(){
    
    return(
        <Suspense fallback={
            
            <div style={{display:"flex",flexDirection:"column",width:"100%",height:"100%",gap:"10px"}}>

            <Skeleton style={{display:"flex",marginTop:"5px"}}>
            <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column",gap:"3px"}}>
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
            <Fetch/>
        </Suspense>
    )
}
async function Fetch(){
    await connection();
    const supabase = await createClient();
  const { data:d1 } = await supabase.auth.getClaims();
  console.log(d1?.claims.user_metadata)
  if(d1?.claims.user_metadata?.role!="admin"){
    return (
        <>
        <p>You have no access</p>
        </>
    )
  }
    const data=await final_ax.get("/purchase/data_fetch");
    let fetched=[]
    if(data.status==200||data.status==201){
        fetched=data.data.map((val:{id: 0,first_name: "",last_name: "",
        meat: "",
        quantity: 0,
        total_cost: 0,
        total_paid: 0,
        balance: 0,
        status: "",
        created: "",
        completed: ""
    })=>Object.values(val))
    console.log(fetched)
    }else {
        throw new Error(data.data);
    }

    return(<>
    <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",gap:"8px"}}>
        <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column",gap:"3px"}}>
        <Header>Fetch Purchase</Header>
        <Child_text>View butchery Purchase below</Child_text>
        </div>
    <div className="tc">
       {fetched.map((da:[
        id: 0,first_name: "",last_name: "",
        meat: "",
        quantity: 0,
        total_cost: 0,
        total_paid: 0,
        balance: 0,
        status: "",
        created: "",
        completed: ""
       ],key:number)=>(
        <Card key={key}>
            <div style={{display:'flex',flexDirection:"row",marginBottom:"5px"}}>
                <Text size={"1"}>Created on {new Date(da[9]).toLocaleDateString('us',{month:"numeric",day:"numeric",year:"numeric"})}</Text>
            </div>
            <div style={{width:'100%',height:'fit-content',display:"flex",flexDirection:"row"
            }}>

            
            <div key={key} style={{width:'100%',height:'fit-content',display:"flex",flexDirection:"column",gap:'1px'
            }}>
            {da.map((va:string|number,key:number)=>(
            key==3?    
                <Text key={key} size={"6"} weight={"regular"} style={{fontFamily:"Inter"}}>
                    {String(va).toLocaleUpperCase()}
                </Text>
           :""
            ))}
            <div style={{width:"100%",display:"flex",flexDirection:'row'}}>
            {da.map((va:string|number,key:number)=>(
            key==1||key==2?    
                <Child_text key={key}>{va}</Child_text>
           :""
            ))}
            </div>

            </div>
            <div style={{width:"fit-content"}}>
                
                {da.map((va:string|number,key:number)=>(
            key==8?    
                <Badge size={"3"} color={va=="incomplete"?"red":va=="paid"?"green":"orange"} key={key}>{va}</Badge>
           :""
            ))}
            </div>
            </div>
            <div style={{display:'flex',flexDirection:"row",width:"100%",justifyContent:"space-evenly",marginTop:"10px"}}>            
           
            <div key={`${key}quantity`} style={{display:"flex",flexDirection:"column",width:"100%"}}>
            <Label>Quantity</Label>
            <Text size={"5"}>{da[4]}</Text>
            </div>
            <div key={`${key}cost`} style={{display:"flex",flexDirection:"column",width:"100%"}}>
            <Label>Cost</Label>
            <Text size={"5"}>{da[5]}</Text>
            </div>
            <div key={`${key}paid`} style={{display:"flex",flexDirection:"column",width:"100%"}}>
            <Label>Paid</Label>
            <Text size={"5"}>{da[6]}</Text>
            </div>
            <div key={`${key}balance`} style={{display:"flex",flexDirection:"column",width:"100%"}}>
            <Label>Balance</Label>
            <Text size={"5"}>{da[7]}</Text>
            </div>
            </div>
            <Update  items={da}></Update>
            </Card>
            
        ))}
    </div>    
    <div className="tb">
    <Table.Root variant="surface" size={"2"} style={{borderRadius:"5px",display:"flex",height:"500px"}}>
        <Table.Header>
            <Table.Row style={{background:"#F5ECEE",borderBottom:"#DEDAD4"}}>
                <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>
                        ID
                    </Text>
                </Table.Cell>
                 <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>
                        First Name
                    </Text>
                </Table.Cell>
                 <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>
                        Last Name
                    </Text>
                </Table.Cell>
                 <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>
                        Meat
                    </Text>
                </Table.Cell>
                 <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>
                        Quantity
                    </Text>
                </Table.Cell>
                 <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>
                        Total Cost
                    </Text>
                </Table.Cell>
                 <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>
                        Total Paid
                    </Text>
                </Table.Cell>
                 <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>
                        Balance
                    </Text>
                </Table.Cell>
                 <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>
                        Status
                    </Text>
                </Table.Cell>
                 <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>
                        Created
                    </Text>
                </Table.Cell>
                 <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>
                        Completed
                    </Text>
                </Table.Cell>
                <Table.Cell>
                    <Text size={"4"} weight={"medium"} style={{fontFamily:"Inter"}}>
                        Action
                    </Text>
                </Table.Cell>
            </Table.Row>
        </Table.Header>
        <Table.Body style={{height:"100%"}}>
            {fetched.map((da:[
        id: 0,first_name: "",last_name: "",
        meat: "",
        quantity: 0,
        total_cost: 0,
        total_paid: 0,
        balance: 0,
        status: "",
        created: "",
        completed: ""
       ],key:number)=>(
            <Table.Row key={key}>
            {da.map((va:string|number,key:number)=>(
                <Table.Cell key={key}>
                    <Child_text1>
                    {va==null?"Incomplete":va}
                    </Child_text1>
                    </Table.Cell>
            ))}
            <Table.Cell>
           <Update  items={da}></Update>
           </Table.Cell>
        </Table.Row>
            
        ))}
        {/* <Table.Row style={{position:"absolute",bottom:"1px",display:"flex",width:"100%",borderTop:"2px solid #DEDAD4",background:"#FFFFFF"}}>
            <Table.Cell style={{width:"100%"}}><Child_text1>1 record</Child_text1></Table.Cell>
            <Table.Cell style={{width:"100%",display:"flex",justifyContent:"right"}}><Child_text1>Amount in Ksh</Child_text1></Table.Cell>
        </Table.Row> */}
        </Table.Body>
    </Table.Root>
    </div>
    </div>
    
    </>)
}