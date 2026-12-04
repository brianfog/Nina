import { useMute } from "@/hooks/GETMutation"



export const GetSupport = {
    send: async(Body:object) => {
        return () => useMute({Body:Body,Route:'/Support',Key:[]});
    },
    call: async() => {
        return 
    }
}