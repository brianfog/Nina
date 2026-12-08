import { useMute } from "@/hooks/useStack"



export const GetSupport = {
    send: async(Body:object) => {
        return () => useMute({Body:Body,Route:'/Support',Key:[]});
    },
    call: async() => {
        return 
    }
}