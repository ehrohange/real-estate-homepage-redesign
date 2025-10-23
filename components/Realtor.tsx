import Image from "next/image";
import React from "react";

const logos = [
    {
        title: "Logo 1",
        src: "/logo-1.webp",
    },
    {
        title: "Logo 2",
        src: "/logo-2.webp",
    },
    {
        title: "Logo 3",
        src: "/logo-3.webp",
    },
    {
        title: "Logo 4",
        src: "/logo-4.webp",
    },
]

const Realtor = () => {
  return (
    <section
      id="realtor"
      className="w-full bg-[#161616] flex flex-col items-center justify-center"
    >
      <div className="flex flex-col gap-4 w-full max-w-lg mx-auto pt-20 pb-10 px-4">
        <div className="flex flex-col items-center text-center justify-center uppercase prim text-white text-[clamp(1rem,3vw,2rem)] leading-none">
          <h2>Meet your realtor</h2>
          <h1 className="text-[#ECEC7F] text-[clamp(2rem,6vw,3.4rem)]">
            Marci Metzger
          </h1>
        </div>
        <div className="relative w-full aspect-square overflow-clip border-b-2 border-[#ECEC7F]">
          <Image
            src={"/realtor.webp"}
            alt="realtor"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col items-center justify-center uppercase text-center text-white
        seco text-[clamp(1rem,3vw,1.6rem)] leading-none gap-2 my-2">
          <h2 className="leading-8 text-white/85">w/ nearly <span className="underline underline-offset-4 text-white/95">3 decades</span> of experience</h2>
          <h1 className="text-white text-[clamp(1.6rem,4vw,2.2rem)]">
            206-919-6886
          </h1>
        </div>
      </div>

      <div className="relative w-full flex flex-col bg-white">
        <div className="absolute top-0 left-0 w-full h-[clamp(8rem,12vw,14rem)] bg-linear-to-b from-[#161616] to-[#161616]/0 z-10" />
        <div className="absolute top-0 left-0 w-full h-[clamp(8rem,12vw,14rem)] bg-linear-to-t from-white to-white/0 z-10" />
        <div className="w-full relative h-[clamp(8rem,12vw,14rem)]">
            <Image src={"/bg-2.webp"} alt="bg-2" fill className="object-cover" />
        </div>
        <div className="py-6 w-full px-4">
            <div className="mx-auto w-full max-w-4xl flex justify-center items-center md:justify-between flex-wrap gap-10">
                {
                    logos.map((item, index) => (
                        <div key={index} className="relative w-[clamp(6rem,8vw,7.5rem)] aspect-square">
                            <Image src={item.src} alt={item.title} fill className="object-contain" />
                        </div>
                    ))
                }
            </div>
        </div>
      </div>
    </section>
  );
};

export default Realtor;
