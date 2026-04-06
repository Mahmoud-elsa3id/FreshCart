'use client'
import React from 'react'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { getCart } from '@/apis/cart/actions/cart.api'
import { Button } from '@/components/ui/button'
import { FaTrash } from "react-icons/fa";
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { deleteItemCart } from '@/apis/cart/actions/deleteCart.action'
import { CartRes, productType } from '@/apis/cart/actions/interfaces/cart.interface'
import { Spinner } from '@/components/ui/spinner'
import Loading from '../loading'
import { updateCart } from '@/apis/cart/actions/updateCart.action'
import { clearCart } from '@/apis/cart/actions/clear.action'
import Link from 'next/link'



export default  function Cart() {
 
 const {data} =useQuery<CartRes>({
    queryKey:['cart'],
    queryFn:async ()=>{
        const data =await fetch(`/api/cart`)
        if(!data.ok) throw new Error('felid to fetch cart')
            return data.json()
    }
 })
 

//delete item form cart
const queryClient=useQueryClient()
const {mutate:delMutate,data:delData,isPending:delPending} = useMutation({
   mutationFn:deleteItemCart, 
   onSuccess:()=>{
    queryClient.invalidateQueries({queryKey:['cart']})
   }
})

// if(delPending) return <Loading></Loading>



//update item form cart
const {mutate:updateMutate,data:updateData,isPending:updataPending} = useMutation({
   mutationFn:updateCart, 
   onSuccess:()=>{
    queryClient.invalidateQueries({queryKey:['cart']})
   }
})
function handelmutate(productId:string,count:number){
    updateMutate({productId,count})

}



//clear cart
const {mutate:clearMutate} = useMutation({
   mutationFn:clearCart, 
   onSuccess:()=>{
    queryClient.invalidateQueries({queryKey:['cart']})
   }
})


if(!data?.numOfCartItems)
    return <h2>the cart is empty</h2>

function handelclear(){
clearMutate()
}



    return (
        <>
        <h1 className='my-2'>Total Price:  <span className='font-bold text-green-500'>{data?.data.totalCartPrice} EGP</span></h1>
      <h3 className='my-2 font-bold'>Numebr Of Cart Item :  <span className=' text-green-500 '>{data?.numOfCartItems}</span></h3>
      <div className="overflow-hidden rounded-md border">
      
      <Table>
        <TableHeader>
          <TableHead>productName</TableHead>
          <TableHead>productImage</TableHead>
          <TableHead>productPrice</TableHead>
          <TableHead>productCount</TableHead>
          <TableHead>Remove Items</TableHead>
        </TableHeader>
        <TableBody>
          {data?.data.products.map((prod:productType)=><>
       <TableRow>
        <TableCell>
            {prod.product.title}
        </TableCell>
        
              
                <TableCell>
                    <img src={prod.product.imageCover} className='w-[100px]' />
                </TableCell>
                

           
                <TableCell>
                     {prod.price} EGP
                </TableCell>
               

            
              <TableCell>
                <div className='flex gap-3 items-center'>
                    <Button onClick={()=>handelmutate(prod?.product?._id,prod.count+1)}>+</Button>
                <span>{prod.count}</span>
                <Button onClick={()=>handelmutate(prod?.product?._id,prod.count-1)}>-</Button>
                </div>
              </TableCell>
              <TableCell>
{<FaTrash className='text-red-700 text-lg' onClick={()=>delMutate(prod?.product?._id)}></FaTrash>}

              </TableCell>
              </TableRow>
          </>)}
              
                
             
          
        </TableBody>
      </Table>
    </div>
    <div className='my-5 flex justify-end w-full'>
        <Button onClick={handelclear}>Clear Cart</Button>
    <Button><Link href={`/checkout/${data?.cartId}`}>Check Out</Link></Button>
    </div>'
  </>
  )
}