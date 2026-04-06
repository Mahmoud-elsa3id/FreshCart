import { getSingleProducts } from "@/apis/singleproduct.api"
import ButtonCom from "@/app/_components/ButtonCom"
import Product from "@/app/_components/Product/Product"
import MySlider from "@/app/_components/Slider/Slider"
import { Button } from "@/components/ui/button"
import { StarIcon } from "lucide-react"
import Image from "next/image"


export default async function page({params}:{params:Promise<{id:string}>}) {
 
 const id = (await(params)).id
 const data = await getSingleProducts(id)
 
    return (
    <div className="flex items-center">
     <div className="md:1/3 w-full p-4">
     <Image
     src={data.imageCover}
     width={200}
     height={200}
     alt=""
     className="w-2/3"
     />
     <div className="flex gap-3 w-75 content-center">
        {/* {data.images.map(img=><Image src={img} alt="pic" key={img} width={50} height={50} className="cursor-pointer"/>)} */}
        <MySlider pageList={data.images} slidesPerView={3}/>
     </div>
     </div>
     <div className="md:2/3 w-full p-4">
     <h5 className='font-light text-gray-500 my-2'>{data.category.name}</h5>
     <h5 className='font-light text-gray-500 my-2'>{data.category._id}</h5>
      
      <h2 className='line-clamp-2'>{data.title}</h2>
      <p>{data.description}</p>


    {/* {rating} */}
<p className='flex gap-2 items-center'>{data.ratingsAverage} <StarIcon className='text-yellow-500 '></StarIcon></p>


      {/* {price} */}
      <div className='flex justify-between items-center'>
        <div>{data.priceAfterDiscount?(<div className='flex gap-3 my-2'>
        <p className='text-green-500'>{data.priceAfterDiscount}EGP</p>
        <p className='text-gray-500 text-sm line-through'>{data.price}EGP</p>
      </div>
      )
      
      :(<p className='my-2'>{data.price}EGP</p>)}</div>
      
      </div>
      <div className="flex  gap-5 my-5">
        <ButtonCom id={id} cls='w-full block cursor-pointer text-white d-block'>Add To Cart</ButtonCom>
        <Button className='w-1/2 block'>Buy Now</Button>
      </div>
      </div>
    </div>
  )
}
