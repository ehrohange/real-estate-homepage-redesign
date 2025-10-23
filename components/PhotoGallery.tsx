"use client"
import React from 'react'
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from './ui/carousel'
import Image from 'next/image'

const slideData = [
    {
        title: "Carousel 1",
        src: "/car-1.webp",
    },
    {
        title: "Carousel 2",
        src: "/car-2.webp",
    },
    {
        title: "Carousel 3",
        src: "/car-3.webp",
    },
    {
        title: "Carousel 4",
        src: "/car-4.webp",
    },
    {
        title: "Carousel 5",
        src: "/car-5.webp",
    },
    {
        title: "Carousel 6",
        src: "/car-6.webp",
    },
]

const PhotoGallery = () => {
  return (
    <div className="relative w-full max-w-md md:max-w-xl lg:max-w-2xl xl:max-w-5xl mx-auto">
      <Carousel opts={{loop: true}} >
        <CarouselContent>
            {slideData.map((item, index) => (
                <CarouselItem key={index} className="md:basis-2/3 lg:basis-2/3 select-none">
                    <div className='relative w-full aspect-square border-b-2 border-[#ECEC7F]'>
                        <Image src={item.src} alt={item.title} fill className='object-cover' />
                    </div>
                </CarouselItem>
            ))}
        </CarouselContent>
      <CarouselPrevious className=' ' />
      <CarouselNext className='' />
      </Carousel>
    </div>
  )
}

export default PhotoGallery