
import {createBrowserClient} from "@supabase/ssr"

export default async function Client(){
    return createBrowserClient(
        process.env.NEXT_PUBLIC_URL!,
        process.env.NEXT_PUBLIC_API!
    )
}