import Product from "./_components/Product/Product";
import slider1 from '../assets/imgs/slider-image-1.png'
import MySlider from "./_components/Slider/Slider";
import { lazy, Suspense } from 'react';
import Loading from "./_components/Loading/Loading";
import { getServerSession } from "next-auth";
const Categories = lazy(() => import('./_components/Categories/Categories'));
export default async function Home() {


const data = await getServerSession(); 


  return (
   <div>

    {/* {slider} */}

{/* there is problem */}
    <h1 className="my-5 text-green-500 ">Wellcome <span className="text-black underline font-bold">{data?.user?.name}!</span></h1>  
    
<MySlider pageList={[slider1.src,slider1.src,slider1.src]} slidesPerView={1}/>

    {/* {categories} */}
    
<Suspense fallback={<Loading></Loading>}>
  <Categories></Categories>
</Suspense>
    {/* {product} */}
<Product/>

   </div>
  );
}
