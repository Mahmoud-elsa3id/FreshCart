import { brandInterface } from '@/interfaces/brands.interface'
import Link from 'next/link'
import React from 'react'
import Image from 'next/image'

interface BrandItemProps {
  brand: brandInterface
}

export default function BrandItem({ brand }: BrandItemProps) {
  return (
    <div className='p-4 rounded-[8px] border border-border-color'>
      <Link href={`/brands/${brand._id}`}>
        <Image
          src={brand.image || '/placeholder.png'}
          alt={brand.name}
          width={100}
          height={100}
          className='w-1/2 block mx-auto'
        />
      </Link>

      <h5 className='font-light text-gray-500 my-2'>{brand.name}</h5>
    </div>
  )
}