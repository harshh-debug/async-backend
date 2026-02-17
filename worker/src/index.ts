import { createClient } from "redis";

const client = createClient()


async function main(){
    try {
        await client.connect()
        while(1){
            const response = await client.brPop("submission",0)
            console.log(response)
            await new Promise((resolve)=>setTimeout(resolve,1000))
            console.log("Proccessed user submission")
        }
        
    } catch (error) {
        console.log(error)
        
    }
}
main()