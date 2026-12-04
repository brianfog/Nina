'use client'
import MainBox from "@/components/mainSec/MainBox";
import { useSearchParams } from "next/navigation";
import React from "react";

const HomePage = () => {

  const SearchParam = useSearchParams();


  return (
    <>
      <MainBox Page={Number(SearchParam.get('Page')) ?? 0} ID={SearchParam.get('Id') ?? 'Clothes'}/>
    </>
  )
}

export default React.memo(HomePage);