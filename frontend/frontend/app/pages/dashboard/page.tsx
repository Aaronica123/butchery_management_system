

import { Badge, Card, Skeleton } from "@radix-ui/themes"
import { Theme } from "@radix-ui/themes/dist/cjs/index.js";
import { Button } from "@radix-ui/themes";
import { Child_text, Child_text1, Header } from "@/components/text";
import { Text } from "@radix-ui/themes";
import { ArrowBigDownDash, ArrowDownRight, ArrowDownUp, ArrowUpAZ, ArrowUpRight, AwardIcon } from "lucide-react";
import { val } from "@/components/supabase";
import { Suspense } from "react";
import { connection } from "next/server";
import { createClient } from "@/components/auth/server";
import { TrendingUp,TrendingDown } from "lucide-react";
import "@/app/pages/forms/stock/fetch/stock.css"
export default function Render(){
    return(
        <Suspense fallback={<>
        
        <div style={{display:"flex",flexDirection:"column",width:"100%",height:"100%",gap:"10px"}}>

            <Skeleton style={{display:"flex",marginTop:"5px"}}>
            <div style={{width:"fit-content",height:"fit-content",display:"flex",flexDirection:"column"}}>
               <Header>Welcome User</Header>
               <Child_text>View Todays Butchery Data</Child_text>
            </div>
            </Skeleton>
            <Skeleton style={{display:"flex",marginTop:"5px"}}>
                 <div style={{display:"flex",flexDirection:'column',gap:'5px'}}>
            <div style={{display:"flex",flexDirection:"column"}}>
                <Text size={"4"} style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#282420",display:"flex"}}>Opening Stock</Text>
                <Text size={"1"}
                style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#77716B",display:"flex"}}
                >View todays opening stock</Text>
            </div>
            <Card style={{display:"flex",flexDirection:"column",gap:"10px",height:"100px"}}>
            
            </Card>
            </div>
            </Skeleton>
            <Skeleton style={{display:"flex",marginTop:"5px"}}>
                 <div style={{display:"flex",flexDirection:'column',gap:'5px'}}>
            <div style={{display:"flex",flexDirection:"column"}}>
                <Text size={"4"} style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#282420",display:"flex"}}>Opening Stock</Text>
                <Text size={"1"}
                style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#77716B",display:"flex"}}
                >View todays opening stock</Text>
            </div>
            <Card style={{display:"flex",flexDirection:"column",gap:"10px",height:"100px"}}>
            
            </Card>
            </div>
            </Skeleton>
        </div>
        </>}>
            <Dashboard/>
        </Suspense>
    )
}
async function Dashboard(){
    await connection();
    const { data:d1 } = await (await createClient())
  .schema("butchery_schema")
  .from("new_view1")
  .select("stock_total,sales_total,diff,dt,td,expenses_sum")
  .order("dt", { ascending: false }).limit(1);


    const fetched1=d1?.map((v:{stock_total:0,sales_total:0,diff:0,dt:""
        ,td:0,expenses_sum:0
    })=>Object.values(v));
    console.log(fetched1)
     const da1=(await createClient()).auth.getSession();
     const v=(await da1).data.session?.user?.user_metadata?.role;
     console.log((await da1).data.session);
     console.log((await da1).error?.message);
    const trans=await val.schema("butchery_schema").from("main_branch").select("meat,transfered").eq("created",new Date().toLocaleDateString()).filter("transfered","gt",0);
    console.log(trans)
    const trans_dis=trans?.data?.map((v)=>Object.values(v));
    const data=await val.schema("butchery_schema").from("total").select("*")
    const diff=await val.schema("butchery_schema").from("new_view").select("stock_total,sales_total,diff").eq("dt",new Date().toLocaleDateString()).limit(1);
    console.log(diff);
    const ex=await val.schema("butchery_schema").from("expenses").select("total").eq("created",new Date().toLocaleDateString());
    const dis_exp=ex?.data?.map((v)=>Object.values(v))
    console.log(dis_exp)
    const y=await val.schema("butchery_schema").from("main_branch").select("meat,sold").eq("created",new Date().toLocaleDateString())
    console.log(y.data)
    const mt=y?.data?.map((v)=>Object.values(v))
    console.log(mt)
    const p=diff?.data;
    console.log(p?.length)
    console.log(p?.[0])
    const cur=await val.schema("butchery_schema").from("main_branch").select("created").limit(1).order("created",{ascending:false})
    console.log(cur)
    let arr=[{meat: "", closing: 0, created: ''}]
    const stock= await val.schema("butchery_schema").rpc("get_unique_col")
    console.log(stock.data)
    arr=stock?.data
    
    const final=arr.map((v1)=>Object.values(v1))
    console.log(final)
    
    console.log(data.data?.[0])
   if(data.data){

   }
    const fetched=data?.data?.map((va)=>Object.values(va))
    console.log(fetched)
    return(
        <>
       
        <div style={{width:"100%",height:"100%",display:"flex",flexDirection:"column",gap:"10px"}}>
            <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column"}}>
               <Header>Welcome User</Header>
               <Child_text>View Todays Butchery Data</Child_text>
            </div>
            <div style={{display:"flex",flexDirection:'column',gap:'5px'}}>
            <div style={{display:"flex",flexDirection:"column"}}>
                <Text size={"4"} style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#282420",display:"flex"}}>Opening Stock</Text>
                <Text size={"1"}
                style={{fontFamily:"Lora",wordSpacing:"0.5px",color:"#77716B",display:"flex"}}
                >View todays opening stock</Text>
            </div>
            <Card style={{display:"flex",flexDirection:"column",gap:"10px"
                ,boxShadow:"0 2px 4px rgba(43, 52, 55, 0.05), 0 5px 12px rgba(43, 52, 55, 0.09),  0 5px 12px rgba(43, 52, 55, 0.09)"
            }}>
            {final.map((da,index)=>((
                
                <div key={index} style={{display:"flex",flexDirection:"row"}}>
                <Text size={"3"}
                style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#77716B",display:"flex",width:"100%",alignItems:"center"}}
              
                >{da[0].toString().toUpperCase()}</Text>
                <Text size={"6"} weight={"bold"}
                style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#282420",display:"flex",width:"100%",justifyContent:"right",alignItems:"center"}}
                >{da[1]} {da[0].toString()=="chicken"?"pcs":"kg"}</Text>
                </div>
                
            )))}
            </Card>
            </div>

<div style={{display:"flex",flexDirection:'column',gap:'5px'}}>
            <div style={{display:"flex",flexDirection:"column"}}>
                <Text size={"4"} style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#282420",display:"flex"}}>
                    Balances Summary</Text>
                <Text size={"1"}
                style={{fontFamily:"Lora",wordSpacing:"0.5px",color:"#77716B",display:"flex"}}
                >View Latest Balances </Text>
            </div>
            <div className="stock_tc">
        {fetched1?.map((v,key:number)=>(
            <Card key={key}
            variant="classic"
           style={{display:"flex",flexDirection:"column",gap:"8px",boxShadow:"0 2px 4px rgba(43, 52, 55, 0.05), 0 5px 12px rgba(43, 52, 55, 0.09),  0 5px 12px rgba(43, 52, 55, 0.09)"}}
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
       </div>
    
            <div style={{display:"flex",flexDirection:'column',gap:'5px'}}>
            <div style={{display:"flex",flexDirection:"column"}}>
                <Text size={"4"} style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#282420",display:"flex"}}>
                    Sales Summary</Text>
                <Text size={"1"}
                style={{fontFamily:"Lora",wordSpacing:"0.5px",color:"#77716B",display:"flex"}}
                >View Summary of Sales, </Text>
            </div>
            
            {p?.length==0?
            <Card style={{display:"flex",flexDirection:"column",boxShadow:"0 2px 4px rgba(43, 52, 55, 0.05), 0 5px 12px rgba(43, 52, 55, 0.09),  0 5px 12px rgba(43, 52, 55, 0.09)"}}>

                <div style={{display:"flex",flexDirection:'row'}}>
                <div style={{display:"flex",flexDirection:'column'}}>
                <Text >Sales</Text>
                <Text
                size={"4"} style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#282420",display:"flex"}}>0 Ksh</Text>
                </div> 
                <div style={{display:"flex",flexDirection:'column'}}>  
                <Text>Stock Sold</Text>
                <Text
                size={"4"} style={{fontFamily:"Lora",wordSpacing:"-1.5px",color:"#282420",display:"flex"}}>0 Ksh</Text>
                </div> 
                <div style={{display:"flex",flexDirection:'column'}}>
                <Text>Matching</Text>
                <Badge color="orange">0</Badge>
                </div>
                </div>
            </Card>:<Card style={{display:"flex",flexDirection:"column",gap:"10px",boxShadow:"0 2px 4px rgba(43, 52, 55, 0.05), 0 5px 12px rgba(43, 52, 55, 0.09),  0 5px 12px rgba(43, 52, 55, 0.09)"}}>
                <div style={{display:'flex',flexDirection:"column"}}>
                <Text>Sales Amount</Text>
                <Text style={{display:"flex"}}>{Number(p?.[0].sales_total)} Ksh</Text>
                </div>
                 <div style={{display:'flex',flexDirection:"column"}}>
                <Text>Stock Amount</Text>
                <Text style={{display:"flex"}}>{Number(p?.[0].stock_total)} Ksh</Text>
                </div>
                <div  style={{display:"flex",flexDirection:"column",width:"100%"}}>
                    <Text>Stock Sold</Text>    
                
                <div style={{display:"flex",flexDirection:"row"}}>
                
                {mt?.map((y,index)=>((
                    <div key={index} style={{display:"flex",flexDirection:"column",justifyContent:"space-evenly",width:"100%"}}>
                        <Text>{y[0]}</Text>
                        <Text style={{display:"flex"}}>{y[1]} {y[0]=="chicken"?"pcs":"kg"}</Text>
                    </div>
                )))}
                </div>
                </div>
                <div style={{display:"flex",flexDirection:'column'}}>
                    <Text>Transfered</Text>
                 <div style={{display:"flex",flexDirection:'row'}}>
                {
                    trans_dis?.map((v,index)=>((
                       
                        <div key={index} style={{display:"flex",flexDirection:"column",justifyContent:"space-evenly",width:"100%"}}>
                        <Text>{v[0]}</Text>
                        <Text style={{display:"flex"}}>{v[1]} {v[0]=="chicken"?"pcs":"kg"}</Text>
                    </div>
                    )))
                }
                </div>
                </div>
                {Number(dis_exp?.length)>0?
               
                     dis_exp?.map((v,index)=>((
                        <div key={index} style={{display:"flex",flexDirection:"column",justifyContent:"space-evenly",width:"100%"}}>
                         <Text>Expenses</Text>
                        <Text style={{display:"flex"}}>{v[0]} Ksh</Text>
                        </div>
                    )))
                    :
                     <div style={{display:"flex",flexDirection:"column",justifyContent:"space-evenly",width:"100%"}}>
                      <Text>Expenses</Text>
                       <Text style={{display:"flex"}}>0 Ksh</Text>
                      </div> }
                
                 <div style={{display:'flex',flexDirection:"column"}}>
                <Text>Sales Difference</Text>    
                <Badge color="orange">
                    {Number(p?.[0].diff)} Ksh
                </Badge>
                </div>
                </Card>}
            </div>    
            {v=="admin"?  
            <div style={{width:"100%",height:"fit-content",display:"flex",flexDirection:"column",gap:"8px"}}>
            <div style={{width:"100%",height:"fit-content",gap:"5px",display:"flex"}}>
                <Card size={"1"} variant="classic" style={{width:"100%",display:"flex",flexDirection:"column",alignItems:"flex-end"}}>
                 <Child_text1>Sales</Child_text1>
                
                <Text size={"8"} weight={"regular"} style={{fontFamily:"lora"}}>{data.data?.[0].sales_sum}</Text>
                
                {/* <Badge color="red" style={{marginTop:"10px"}}>15%
                    <ArrowDownRight></ArrowDownRight>
                </Badge> */}
                </Card>
                <Card size={"1"} variant="classic" style={{width:"100%",display:"flex",flexDirection:"column",alignItems:"flex-end"}}>
                 <Child_text1>Expenses</Child_text1>
                
                <Text size={"8"} weight={"regular"} style={{fontFamily:"lora"}}>{data.data?.[0].expenses_sum}</Text>
                {/* <Badge color="green" style={{marginTop:"10px"}}>15%
                    <ArrowUpRight></ArrowUpRight>
                </Badge> */}
                
                </Card>
                
            </div>
            <div style={{width:"100%",height:"fit-content",gap:"5px",display:"flex"}}>
                <Card size={"1"} variant="classic" style={{width:"100%",display:"flex",flexDirection:"column",alignItems:"flex-end"}}>
                 <Child_text1>Profit</Child_text1>
                
                <Text size={"8"} weight={"regular"} style={{fontFamily:"lora"}}>{data.data?.[0].profit}</Text>
                
                {/* <Badge color="red" style={{marginTop:"10px"}}>15%
                    <ArrowDownRight></ArrowDownRight>
                </Badge> */}
                </Card>
                <Card size={"1"} variant="classic" style={{width:"100%",display:"flex",flexDirection:"column",alignItems:"flex-end"}}>
                 <Child_text1>Pending balances</Child_text1>
                
                <Text size={"8"} weight={"regular"} style={{fontFamily:"lora"}}>{data.data?.[0].balance_sum}</Text>
                {/* <Badge color="green" style={{marginTop:"10px"}}>15%
                    <ArrowUpRight></ArrowUpRight>
                </Badge> */}
                
                </Card>
                
            </div>
            </div>
            :""}  
            

        </div>
        
        </>
    )
}