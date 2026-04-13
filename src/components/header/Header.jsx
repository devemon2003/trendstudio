import { Barcode } from 'lucide-react'
import React, { useState } from 'react'


const Header = () => {
  const [togglebtn, settogglebtn] = useState(false)

  const clicktoggle = () =>{
    settogglebtn(!togglebtn)
  }

  return (
    <header className='relative lg:fixed max-w-480 w-full  py-4 px-8 flex items-center justify-between z-20 bg-[#FCF9F7CC]'>
      <div className='md:w-50 w-30'>
        <img src='/images/logo.png' alt="logo" />
      </div>
      <nav className='hidden lg:block'>
        <ul className='font-bold text-[14px] flex items-center gap-12 text-[#737373]'>
            <li className='cursor-pointer hover:text-[#000000] hover:border-b-2 transition duration-100'>Audio</li>
            <li className='cursor-pointer hover:text-[#000000] hover:border-b-2 transition duration-100'>HOME OFFICE</li>
            <li className='cursor-pointer hover:text-[#000000] hover:border-b-2 transition duration-100'>Wearables</li>
            <li className='cursor-pointer hover:text-[#000000] hover:border-b-2 transition duration-100'>Curations</li>
        </ul>
      </nav>
      <div className='flex items-center gap-7'>
        <a href=""><img src='/images/Icon.png' alt="cart logo" /></a>
        <a href=""><img src='/images/contact.png' alt="contact logo" /></a>
        <div className='lg:hidden' onClick={clicktoggle}>
          <Barcode />
        </div>
      </div>

      {togglebtn ? <div className='absolute top-full left-0 w-full bg-[#FCF9F7] shadow-md z-20 border-t-gray-300'>

          <ul className='flex flex-col items-start gap-6 p-6 font-bold text-[#737373]'>
            <li className='cursor-pointer hover:text-black'>Audio</li>
            <li className='cursor-pointer hover:text-black'>Home Office</li>
            <li className='cursor-pointer hover:text-black'>Wearables</li>
            <li className='cursor-pointer hover:text-black'>Curations</li>
          </ul>

        </div> : ""}
    </header>
  )
}

export default Header
