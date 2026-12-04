'use client'
import { newUSER, logUSER } from "@/Types/typeLib";
import { useMute } from "./GETMutation";


export const useSignUP = ({user} : {user : newUSER}) => {

    const {mutate, isPending,isError} = useMute({Body:user,Route:'/signup',Key:['user']});

    mutate();

    return {isPending, isError}

}

export const useLogIn = ({user} : {user : logUSER}) => {

    const {mutate, isPending,isError} = useMute({Body:{...user},Route:'/login',Key:['user']});

    mutate();

    return {isPending, isError}

}
