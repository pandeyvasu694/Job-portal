import React, { useContext, useRef } from 'react'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'

const Hero = () => {

    const {setSearchFilter, setIsSearched} = useContext(AppContext)

    const titleRef = useRef(null)
    const locationRef = useRef(null)

    const onSearch = () => {
        setSearchFilter({
            title: titleRef.current.value,
            location: locationRef.current.value
        })
        setIsSearched(true) 
    }

  return (
    <div className='container 2xl:px-20 mx-auto my-10'>
      <div 
        className='text-white py-36 text-center mx-2 rounded-xl relative bg-cover bg-center bg-no-repeat'
        style={{ backgroundImage: `url(${assets.career})` }}
      >
        {/* Optional: Add overlay for better text readability */}
        <div className='absolute inset-0 bg-opacity-50  rounded-xl'></div>
        
        {/* Content */}
        <div className='relative z-10'>
          <h2 className='text-2xl md:text-3xl lg:text-[55px] font-medium mb-4'>Build Career at <span className='font-bold text-red-600' style={{ textShadow: '-1px -1px 0 white, 1px -1px 0 white, -1px 1px 0 white, 1px 1px 0 white' }}>NSP</span></h2>
          <p className='mb-8 max-w-xl mx-auto text-2xl font-semibold px-5'>Work you will love, <span className='font-bold text-red-600' style={{ textShadow: '-1px -1px 0 white, 1px -1px 0 white, -1px 1px 0 white, 1px 1px 0 white' }}>with people you will respect.</span> </p>
          <div className='flex items-center justify-between bg-white rounded text-gray-700 max-w-xl pl-4 mx-4 sm:mx-auto'>
              <div className='flex items-center'>
                  <img className='h-4 sm:h-5' src={assets.search_icon} alt="" />
                  <input type="text" placeholder='Search for jobs' className='max-sm:text-xs p-2 rounded outline-none w-full' ref={titleRef} />
              </div>
              <div className='flex items-center'>
                  <img className='h-4 sm:h-5' src={assets.location_icon} alt="" />
                  <input type="text" placeholder='Location' className='max-sm:text-xs p-2 rounded outline-none w-full' ref={locationRef} />
              </div>
              <button onClick={onSearch} className='bg-red-600 px-6 py-2 rounded text-white m-1 hover:bg-red-700 cursor-pointer'>Search</button>
          </div>
        </div>
      </div>

      {/* <div className='border border-gray-300 shadow-md mx-2 mt-5 p-6 rounded-md flex'>
          <div className='flex justify-center gap-10 lg:gap-16 flex-wrap'>
              <p className='font-medium'>Trusted By</p>
              <img className='h-6' src={assets.microsoft_logo} alt="" />
              <img className='h-6' src={assets.walmart_logo} alt="" />
              <img className='h-6' src={assets.accenture_logo} alt="" />
              <img className='h-6' src={assets.samsung_logo} alt="" />
              <img className='h-6' src={assets.amazon_logo} alt="" />
              <img className='h-6' src={assets.adobe_logo} alt="" />
              <img className='h-6' src={assets.samsung_logo} alt="" />
              <img className='h-6' src={assets.microsoft_logo} alt="" />
          </div>
      </div> */}

    </div>
  )
}

export default Hero