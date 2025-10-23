import React from "react";
import { IoLogoWhatsapp } from "react-icons/io";

const Contacts = () => {
  return (
    <section
      id="contacts"
      className="bg-[#161616] w-full py-10 space-y-10 px-4"
    >
      <div className="flex flex-col items-center text-center justify-center uppercase prim text-white text-[clamp(1rem,3vw,2rem)] leading-none">
        <h2>You may</h2>
        <h1 className="text-[#ECEC7F] text-[clamp(2rem,6vw,3.4rem)]">
          Call Us or Visit
        </h1>
      </div>
      <div className="mx-auto w-full max-w-6xl grid md:grid-cols-2 gap-10 md:gap-4">
        <div className="flex flex-col items-center justify-center gap-4">
          <h1 className="seco text-2xl text-white/85 text-center md:text-left w-full mb-2">
            Send Message
          </h1>
          <div className="w-full grid text-white">
            <p className="seco text-sm">Name</p>
            <input
              type="text"
              className="border-b border-white/50 py-2 pl-2 rounded-xs w-full"
            />
          </div>
          <div className="w-full grid text-white">
            <p className="seco text-sm">Email*</p>
            <input
              type="text"
              className="border-b border-white/50 py-2 pl-2 rounded-xs w-full"
            />
          </div>
          <div className="w-full grid text-white">
            <p className="seco text-sm">Message</p>
            <textarea className="border-b border-white/50 py-2 pl-2 rounded-xs w-full" />
          </div>
          <button type="button"
            className="w-full lg:max-w-xs lg:ml-auto uppercase seco font-black text-[#161616]/80 text-[clamp(0.65rem,2vw,0.8rem)]
        bg-white rounded-full py-3 tracking-[0.2rem] mt-4 md:mt-8 shadow-[#ECEC7F]/50 shadow-sm"
          >
            Submit
          </button>
        </div>
        <div className="w-full flex flex-col md:pl-8 justify-baseline gap-4 text-white/95">
          <h1 className="font-semibold text-xl">
            Marci Metzger - THE RIDGE REALTY GROUP
          </h1>
          <h3>3190 HW-160, Suite F, Pahrump, Nevada 89048, United States</h3>
          <h3 className="text-white/85">(206) 919-6886</h3>
          <h1 className="text-xl font-semibold">Office Hours</h1>
          <h3>
            Open Daily <span>08:00 am - 07:00pm</span>
          </h3>
          <p className="text-white/85">
            Appointments outside office hours available upon request. Just call!
          </p>
          <button type="button"
            className="w-full lg:max-w-sm border border-white -ml-2 uppercase seco font-black text-white/95 text-[clamp(0.65rem,2vw,0.8rem)]
         rounded-full py-3 tracking-[0.2rem] flex items-center justify-center gap-2 shadow-[#ECEC7F]/50 shadow-sm h-fit bg-white/10"
          >
           <IoLogoWhatsapp className="text-xl" /> Message Us on WhatsApp
          </button>
        </div>
      </div>
      <div
        style={{
          width: "100%",
          height: "400px",
          overflow: "hidden",
        }}
      >
        <iframe
          style={{ border: 0, width: "100%", height: "100%" }}
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          src="https://www.google.com/maps/embed?pb=!1m26!1m12!1m3!1d65334907.278203666!2d96.45709933633599!3d1.855520118311797!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m11!3e6!4m3!3m2!1d14.614528!2d121.044992!4m5!1s0x80c639760f7b12f3%3A0xa05207dd285dc73c!2sTHE%20RIDGE%20REALTY%20GROUP%2C%203190%20NV-160%20Suite%20F%2C%20Pahrump%2C%20NV%2089048%2C%20United%20States!3m2!1d36.1842494!2d-115.9552532!5e0!3m2!1sen!2sph!4v1761238577114!5m2!1sen!2sph"
        ></iframe>
      </div>
    </section>
  );
};

export default Contacts;
