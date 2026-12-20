import AuthPar from "@/components/auth";
import Navbar from "@/components/navbar";


export default function Child({children}:{children:React.ReactNode}){
return(
    <>
    <AuthPar>
    <Navbar>
        {children}
    </Navbar>
    </AuthPar>
    
    </>
)
}