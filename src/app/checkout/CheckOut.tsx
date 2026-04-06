'use client'
import { onlinePayment } from '@/apis/payment/checkout.api'
import { Button } from '@/components/ui/button'
import { useParams } from 'next/navigation'
import React from 'react'
import { useForm } from 'react-hook-form'


export default function CheckOut({cartId}:{cartId:string}) {

useParams()

interface formData{
  city:string,
  details:string,
  phone:string
}

const{register,handleSubmit}=useForm<formData>()

async function  handelCheckOut(data:formData)
{
  const res = await  onlinePayment(cartId,data)
  console.log(res)
  if(res.status==='success')
   window.location.href=res.session.url
}

  return (
    <div className=''>
      <form action="" className='w-1/2 mx-auto my-7 '
      onSubmit={handleSubmit(handelCheckOut)}>
      <input{...register('details')} type="text" className='w-full my-2 border border-gray-500 p-4 rounded-2xl' placeholder='details'/>
      <input{...register('phone')} type="tel" className='w-full my-2 border border-gray-500 p-4 rounded-2xl' placeholder='phone'/>
      <input{...register('city')} type="text" className='w-full my-2 border border-gray-500 p-4 rounded-2xl' placeholder='city'/>
      <Button>Check Out</Button>
      </form>

    </div>
  )
}
