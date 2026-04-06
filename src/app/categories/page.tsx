import MySlider from '../_components/Slider/Slider'
import slider1 from '../../assets/imgs/cat.jpg'
import { IoLayers } from "react-icons/io5";

import { CategoryInterface, getCategories } from '../../apis/categories.api'
import React from 'react'

export default async function page() {
 const data = await getCategories()
 console.log(data)
    return (
    <div>
      <div>
        <MySlider pageList={[slider1.src]} slidesPerView={1} />
      </div>
        <h2 className='my-4 flex gap-2'><IoLayers className='text-green-500 text-3xl'/>
 All <span className='text-green-500 underline '> Categories</span></h2>
        <div className='grid lg:grid-cols-6 gap-5 my-5  md:grid-cols-5 grid-cols-2'>
      {data.map(cat=><CatItem key={cat._id} cat={cat}></CatItem>)}
    </div>
    </div>
  )
}



function CatItem({cat}:{cat:CategoryInterface}){
return <div className='text-center border border-border-color rounded-[8px] shadow-md mb-48'>
    <img src={cat.image} width={100} height={100} className='rounded-full size-20 mx-auto my-4' alt="" />
    <p className='font-bold'>{cat.name}</p>
</div>

}