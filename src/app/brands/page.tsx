import { getBrands } from '@/apis/brands.api'
import React from 'react'
import BrandItem from '../_components/brandsItem/brandItem'
import MySlider from '../_components/Slider/Slider'
import slider1 from '../../assets/imgs/pur.jpg'
import { CgPathExclude } from "react-icons/cg"

export default async function Page() {
  const data = await getBrands()

  return (
    <>
      <div>
        <MySlider pageList={[slider1.src]} slidesPerView={1} />
      </div>

      <h2 className='my-4 flex gap-2'>
        <CgPathExclude className='text-purple-900 text-3xl' />
        Top <span className='text-purple-700 underline'>Brands</span>
      </h2>

      <div className='grid lg:grid-cols-6 gap-5 my-5 md:grid-cols-5 grid-cols-2'>
        {data.map(brand => (
          <BrandItem key={brand._id} brand={brand} />
        ))}
      </div>
    </>
  )
}