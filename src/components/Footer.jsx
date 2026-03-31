import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div className='container px-4 2xl:px-20 mx-auto flex items-center justify-between gap-4 py-3 mt-20 bg-linear-to-r from-red-500 to-red-700'>
      <img className='border border-black rounded-full' width={120} src="/new-nsp-logo2.png" alt="" />
      <p>Copyright @NSP | All right reserved.</p>
      <div className='flex gap-2.5'>
        <img className='cursor-pointer' width={38} src={assets.instagram_icon} alt="" />
        <img className='cursor-pointer' width={38} src={assets.facebook_icon} alt="" />
        <img className='cursor-pointer' width={38} src={assets.twitter_icon} alt="" />
      </div>
    </div>
  )
}

export default Footer
