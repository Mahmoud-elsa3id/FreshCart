'use client'
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';
import Image from 'next/image';
// import Swiper core and required modules
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

// Import Swiper styles
import 'swiper/css';

export default function MySlider ({slidesPerView,pageList}:{slidesPerView:number,pageList:string[]})  {
  return (
    <Swiper
    modules={[Navigation, Pagination,]}
      spaceBetween={5}
      loop
      slidesPerView={slidesPerView}
      navigation
      pagination={{ clickable: true ,renderBullet(index,className){
return`<span class='${className} bg-white! w-5!
rounded-3xl h-5'></span>`
      },bulletActiveClass:'bg-white! opacity-100! w-10! rounded-3xl!'}}
      onSlideChange={() => console.log('slide change')}
      onSwiper={(swiper) => console.log(swiper)}
      
    >
      
      {pageList.map(img=><SwiperSlide key={img}><Image src={img} alt='pic' width={200} height={200} className='w-full h-80 object-cover'/></SwiperSlide>)}
    </Swiper>
  );
};