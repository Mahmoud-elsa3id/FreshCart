
import { productInterface } from '@/interfaces/product.interface'
import { StarIcon } from 'lucide-react'
import Link from 'next/link'
import React from 'react'
import Image from 'next/image'
import ButtonCom from '../ButtonCom'

interface pageProps{
    prod:productInterface
}

export default function ProductItem({prod}:pageProps) {
  return (
    <div className='p-4 rounded-[8px]
    border border-border-color'>
        
      <Link href={`/productdetails/${prod._id}`}>
      <Image 
      src={prod.imageCover} alt={prod.title} width={100} height={100} className='w-1/2 block mx-auto'/>
      </Link>


      <h5 className='font-light text-gray-500 my-2'>{prod.category.name}</h5>
      <p className='line-clamp-2'>{prod.title}</p>


    {/* {rating} */}
<p className='flex gap-2 items-center'>{prod.ratingsAverage} <StarIcon className='text-yellow-500 '></StarIcon></p>


      {/* {price} */}
      <div className='flex justify-between items-center'>
        <div>{prod.priceAfterDiscount?(<div className='flex gap-3 my-2'>
        <p className='text-green-500'>{prod.priceAfterDiscount}EGP</p>
        <p className='text-gray-500 text-sm line-through'>{prod.price}EGP</p>
      </div>
      )
      
      :(<p className='my-2'>{prod.price}EGP</p>)}</div>
      <ButtonCom id={prod._id} cls='rounded-circle cursor-pointer text-white bg-green-500'>+</ButtonCom>
      </div>
    </div>
  )
}

