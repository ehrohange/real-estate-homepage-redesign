import Image from "next/image";
import React from "react";

const services = [
  {
    title: "Real Estate Done Right",
    body: "Nervous about your property adventure? Don’t be. Whether you're getting ready to buy or sell your residence, looking at investment properties, or just curious about the markets, our team ensures you get the best experience possible!",
    src: "/service-1.webp",
  },
  {
    title: "Commercial & Residential",
    body: "Large or small, condo or mansion, we can find it and get at the price that's right. Fixer-uppers? Luxury? We can help with all of it! We live, work, and play in this community. Happy to help you find where to put you hard-earned dollars.",
    src: "/service-2.webp",
  },
  {
    title: "Rely on Expertise",
    body: "If you have questions about affordability, credit, and loan options, trust us to connect you with the right people to get the answers you need in a timely fashion. We make sure you feel confident and educated every step of the way.",
    src: "/service-3.webp",
  },
];

const Services = () => {
  return (
    <section id="services" className="relative w-full bg-white">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center gap-4 py-20 px-4 xl:px-0">
        <div className="flex flex-col items-center text-center justify-center uppercase prim text-[#161616]/85 text-[clamp(1rem,3vw,2rem)] leading-none">
          <h2>Here are</h2>
          <h1 className="text-[#161616]/85 text-[clamp(2rem,6vw,3.4rem)]">
            Our Services
          </h1>
        </div>
        <div className="w-full grid md:grid-cols-2 lg:grid-cols-3 gap-6 place-items-stretch">
          {services.map((item, index) => (
            <div
              key={index}
              className="w-full max-w-md mx-auto md:max-w-none h-full flex flex-col border border-[#161616]/10 shadow-md overflow-hidden bg-white"
            >
              <div className="w-full aspect-square relative border-b-2 border-[#ECEC7F]">
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col grow seco items-center gap-2 text-center p-4">
                <h1 className="text-[clamp(1.2rem,2.8vw,1.4rem)] leading-none text-[#161616]/85 font-semibold">
                  {item.title}
                </h1>
                <p className="text-[clamp(0.9rem,2.2vw,1rem)] leading-none text-[#161616]/85">
                  {item.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-[clamp(8rem,12vw,14rem)] bg-linear-to-t from-[#161616] to-[#161616]/0 z-10" />
      <div className="absolute bottom-0 left-0 w-full h-[clamp(8rem,12vw,14rem)] bg-linear-to-b from-white to-white/0 z-10" />
      <div className="w-full relative h-[clamp(8rem,12vw,14rem)]">
        <Image src={"/bg-1.webp"} alt="bg-1" fill className="object-cover" />
      </div>
    </section>
  );
};

export default Services;
