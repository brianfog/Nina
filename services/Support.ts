import { useStack } from "@/hooks/useStack"



export const GetSupport = {
    send: async(Body:object) => {
        return () => useStack.Mutation({Body:Body,Route:'/Support',Key:[]});
    },
    call: async() => {
        return 
    }
}