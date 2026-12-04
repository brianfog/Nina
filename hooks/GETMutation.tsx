'use client'
import { QueryClient, useMutation, useQuery } from "@tanstack/react-query"
import { ApiRq } from "../services/API"


const queryClient = new QueryClient();

export const useMute = ({Body={},Route,Key} : {Body : object, Route : string,Key: string[]}) => {
    
    
    return useMutation({
        mutationFn: () => ApiRq(Route,{method:"POST",body:JSON.stringify(Body)}),
        onSuccess: (Val: object) => {
            queryClient.setQueryData(Key,Val);
        }
    })

}


export const GetQuery = ({Route,Key}: {Route: string , Key: string[]}) => {

    return useQuery({
        queryKey: Key,
        queryFn: () => ApiRq(Route,{})
    })

}