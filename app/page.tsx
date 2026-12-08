
import MainBox from "@/components/mainSec/MainBox";

import React from "react";

const HomePage = async({searchParams} : {searchParams : Promise<{Page ?: number; Id ?: string}>}) => {

  const {Page , Id} = await searchParams;

  return (
    <>
      <MainBox Page={Number(Page) ?? 0} ID={Id ?? 'Clothes'}/>
    </>
  )
}

export default React.memo(HomePage);

export const instant = false;