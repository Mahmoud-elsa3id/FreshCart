import { CategoryInterface, getCategories } from '@/apis/categories.api'


import React from 'react'

export default async function Categories() {
 const data = await getCategories()
 console.log(data)
    return ( 
    <div>
      
        <h2 className='my-4'>Shop by <span className='text-green-500 underline '>Categories</span></h2>
        <div className='grid lg:grid-cols-6 gap-5 my-5  md:grid-cols-5 grid-cols-2'>
      {data.map(cat=><CatItem key={cat._id} cat={cat}></CatItem>)}
    </div>
    </div>
  )
}



function CatItem({cat}:{cat:CategoryInterface}){
return <div className='text-center border border-border-color rounded-[8px] shadow-md py-5 mb-8'>
    <img src={cat.image} width={100} height={100} className='rounded-full size-20 mx-auto my-4' alt="" />
    <p>{cat.name}</p>
</div>

}