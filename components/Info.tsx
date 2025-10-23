import React from "react";
import PhotoGallery from "./PhotoGallery";
import Image from "next/image";

const sellingAdvices = [
    {
        title: "Top Residential Sales Last 5 Years",
        body: "We helped nearly 90 clients in 2021, and closed 28.5 million in sales! Our team works hard everyday to grow and learn, so that we may continue to excel in our market. Our clients deserve our best, & we want to make sure our best is better every year.",
        src: "/sold-1.webp",
    },
    {
        title: "Don't Just List it...",
        body: "Get it SOLD! We exhaust every avenue to ensure our listings are at the fingertips of every possible buyer, getting you top dollar for your home.",
        src: "/sold-2.webp",
    },
    {
        title: "Guide to Buyers",
        body: "Nobody knows the market like we do. Enjoy having a pro at your service. Market analysis, upgrades lists, contractors on speed dial, & more!",
        src: "/sold-3.webp",
    },
]

const Info = () => {
  return (
    <section
      id="info"
      className="w-full flex flex-col gap-30 min-h-screen bg-[#161616] pt-[5vh] sm:pt-[10vh] md:pt-[1vh] pb-10 px-4"
    >
      <div className="w-full grid gap-4">
        <div className="flex flex-col items-center justify-center uppercase prim text-white text-[clamp(1rem,3vw,2rem)] leading-none">
          <h2>Take a gander at our</h2>
          <h1 className="text-[#ECEC7F] text-[clamp(2rem,6vw,3.4rem)]">
            Photo Gallery
          </h1>
        </div>
        <PhotoGallery />
      </div>
      <div className="w-full grid gap-8 lg:gap-12">
        <div className="flex flex-col items-center justify-center uppercase prim text-white text-[clamp(1rem,3vw,2rem)] leading-none">
          <h2>You can also</h2>
          <h1 className="text-[#ECEC7F] text-[clamp(2rem,6vw,3.4rem)]">
            Get it Sold
          </h1>
        </div>
        {
            sellingAdvices.map((item, index) => (
                <div key={index} className={`w-full flex flex-col
                md:max-w-5xl mx-auto items-center gap-4 mt-4`}>
                    <div className="relative w-full max-w-md lg:max-w-2xl aspect-video border-b-2 border-[#ECEC7F]">
                        <Image src={item.src} alt={item.title} fill className="object-cover" />
                    </div>
                    <div className={`grid seco gap-2 lg:gap-4 max-w-md lg:max-w-2xl text-center leading-none`}>
                        <h1 className="text-[clamp(1.2rem,2.8vw,1.9rem)] text-white">{item.title}</h1>
                        <p className="text-[clamp(0.9rem,2.2vw,1.2rem)] text-white/75">{item.body}</p>
                    </div>
                </div>
            ))
        }
      </div>
    </section>
  );
};

export default Info;
