import Image from "next/image";
import React from "react";

const Hero = () => {
  return (
    <section className="flex flex-col w-full">
      <div id="hero" className="relative flex flex-col h-screen">
        <div className="w-full absolute top-[75vh] left-0 bg-[#161616] h-[25vh]"/>
        <div className="w-full bg-linear-to-b from-white to-white/0 h-[40vh] absolute top-0 left-0" />
        <div className="w-full bg-linear-to-t from-[#161616] to-[#161616]/0 h-[60vh] absolute bottom-[25vh] left-0" />
        <div className="absolute top-0 left-0 w-full h-full -z-10">
          <Image
            src={"/bg-1.webp"}
            alt="background-1"
            fill
            className="object-cover"
          />
        </div>

        <div className="w-full relative">
          <div className="mx-auto relative w-[clamp(8rem,40vw,12rem)] py-2 aspect-video">
            <Image
              src={"/logo.webp"}
              alt="logo"
              fill
              className="object-contain"
            />
          </div>
        </div>
        <div className="mt-10 flex flex-col items-center justify-center gap-2 z-20">
          <div
            className="flex flex-col items-center justify-center gap-0 prim uppercase
        text-white leading-none text-[clamp(2rem,6vw,4rem)] font-light"
          >
            <h1>Discover</h1>
            <h1>Your Dream</h1>
            <h1 className="text-[#ECEC7F]">Pahrump Home</h1>
          </div>
          <div className="flex flex-col items-center justify-center gap-0 seco text-white leading-none text-[clamp(1.2rem,2vw,2.4rem)]">
            <h4>with</h4>
            <h4 className="uppercase">Marci Metzger</h4>
            <h4 className="uppercase">The Ridge Realty Group</h4>
          </div>
          <button type="button"
            className="w-full max-w-xs uppercase seco font-black text-[#161616]/80 text-[clamp(0.65rem,2vw,0.8rem)]
        bg-white rounded-full py-3 tracking-[0.2rem] mt-4 md:mt-8"
          >
            Call Now
          </button>
        </div>
        <div className="py-10 px-4 w-full mt-10">
          <form
            action=""
            className="relative mx-auto w-full max-w-md md:max-w-5xl p-6 bg-white text-[#161616]/80 shadow-md shadow-[#ECEC7F]/30"
          >
            <h1 className="prim uppercase text-xl mb-4">Search Listings</h1>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="w-full grid z-10">
                <p className="seco text-sm">Location</p>
                <select
                  name=""
                  id=""
                  className="py-1 border border-[#161616]/50 bg-white/85 rounded-xs"
                ></select>
              </div>
              <div className="w-full grid z-10">
                <p className="seco text-sm">Type</p>
                <select
                  name=""
                  id=""
                  className="py-1 border border-[#161616]/50 bg-white/85 rounded-xs"
                ></select>
              </div>
              <div className="w-full grid z-10">
                <p className="seco text-sm">Sort By</p>
                <select
                  name=""
                  id=""
                  className="py-1 border border-[#161616]/50 bg-white/85 rounded-xs"
                ></select>
              </div>
              <div className="w-full grid grid-cols-2 gap-2 z-10">
                <div className="w-full grid">
                  <p className="seco text-sm">Bedrooms</p>
                  <select
                    name=""
                    id=""
                    className="py-1 border border-[#161616]/50 bg-white/85 rounded-xs"
                  ></select>
                </div>

                <div className="w-full grid">
                  <p className="seco text-sm">Baths</p>
                  <select
                    name=""
                    id=""
                    className="py-1 border border-[#161616]/50 bg-white/85 rounded-xs"
                  ></select>
                </div>
              </div>
              <div className="w-full grid grid-cols-2 gap-2 z-10">
                <div className="grid">
                  <p className="seco text-sm">Min Price</p>
                  <input
                    type="text"
                    className="border-b border-[#161616]/50 rounded-xs w-full"
                  />
                </div>

                <div className="grid">
                  <p className="seco text-sm">Max Price</p>
                  <input
                    type="text"
                    className="border-b border-[#161616]/50 rounded-xs w-full"
                  />
                </div>
              </div>
              <button type="button"
                className="w-full uppercase seco font-bold text-[#ECEC7F] text-[clamp(0.65rem,2vw,0.8rem)]
        bg-[#161616] rounded-full py-3 tracking-[0.2rem] mt-4 z-10"
              >
                Search
              </button>
            </div>
            <div className="absolute bottom-0 w-full h-[50%] right-0 md:w-[50%] md:h-full opacity-15">
                <Image src={"/form-bg.png"} alt="form-bg" fill className="object-contain md:object-cover" />
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Hero;
