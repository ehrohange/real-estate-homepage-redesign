import React from 'react'
import { AiFillInstagram } from 'react-icons/ai'
import { FaFacebookSquare, FaLinkedin } from 'react-icons/fa'
import { FaYelp } from 'react-icons/fa6'

const Footer = () => {
  return (
    <section id="footer" className='w-full bg-[#161616] py-10'>
        <div className="w-full mx-auto max-w-xl flex items-center flex-col justify-center gap-4">
            <div className='w-full max-w-xs grid grid-cols-4 gap-2 text-white'>
                <a href="https://www.facebook.com/MarciHomes/" target="_blank" rel="noopener noreferrer" className='place-items-center text-4xl'>
                    <FaFacebookSquare />
                </a>
                <a href="https://www.instagram.com/marciandlauren_nvrealtors/" target="_blank" rel="noopener noreferrer" className='place-items-center text-4xl'>
                    <AiFillInstagram />
                </a>
                <a href="https://www.linkedin.com/in/marci-metzger-30642496/" target="_blank" rel="noopener noreferrer" className='place-items-center text-4xl'>
                    <FaLinkedin />
                </a>
                <a href="https://www.yelp.com/biz/xr3yQN_m2SgO0R_7S6p62w" target="_blank" rel="noopener noreferrer" className='place-items-center text-4xl'>
                    <FaYelp />
                </a>
            </div>
            <p className='text-center seco text-white/85 text-sm mt-4'>Copyright © 2023 Marci METZGER Homes - All Rights Reserved</p>
        </div>
    </section>
  )
}

export default Footer