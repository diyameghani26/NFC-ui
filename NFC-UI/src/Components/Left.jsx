import React from 'react'
import "remixicon/fonts/remixicon.css";

const Left = () => {
  return (
    <div className='bg-black w-2/3 p-5'>
      <div className='flex  flex-row gap-15 text-xl '>
        <p className='pr-30 ml-4 text-3xl mt-2'>NFC</p>
        <p className='text-x mt-2 font-light'>About</p>
        <p className='text-x mt-2 font-light'>Collection</p>
        <p className='text-x mt-2 font-light'>Delivery</p>
        <p className='text-x mt-2 font-light'>Roadmap</p>
      </div>

      <div className='bg-black w-full p-5 h-53 mt-20'>
        <h2 className='text-4xl font-light -tracking-wide'>NON FUNGIBLE</h2>
        <h1 className='text-9xl tracking-tighter'>CULTURE</h1>
        <p className='text-xs leading-7 font-light mt-1'>Non-fungible Tokens define the essence of web3 , while in the realm of luxury couture, its all about Non-Fungible Couture. These unique creations embody unparalleled craftsmanship , artistic expression, and individuality , redefining luxury in the fashion world .</p>
      </div>
      <div className="flex ml-4 mt-19 ">
        <button className=" pl-6 bg-black rounded-full px-1  py-2 text-x flex items-center gap-4 text-white border">

          Discover Now

 <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
      <i className="ri-arrow-right-line text-black text-xl"></i>
    </div>

        </button>
      </div>

      <div className='absolute bg-white/20 backdrop-blur-2xl border border-white/20  w-113 mt-6 h-39 ml-150 p-3 flex gap-3 rounded-4xl'>
        <div className=' bg-red-400 w-30 h-33 '> 
          <img src="../nfc-ui.jpg" alt="" className='object-cover w-30 h-33'/>
        </div>
        <div className='w-72 h-33 '>
          <p className=' ml-4'>Ai Prompts</p>

       <div className='flex h-26 w-76 mt-1  flex-wrap text-center justify-center'>

  <div className=' font-light inline-flex items-center justify-center m-1 px-4 py-1 text-sm border border-amber-50 rounded-2xl'>Neon</div>
  <div className=' font-light inline-flex items-center justify-center m-1 px-4 py-1 text-sm border border-amber-50 rounded-2xl'>Woman</div>
  <div className='font-light inline-flex items-center justify-center m-1 px-2 py-1 text-sm border border-amber-50 rounded-2xl mr-4'>Techwear</div>
  <div className='font-light inline-flex items-center justify-center m-1 px-2 py-1 text-sm border border-amber-50 rounded-2xl'>Fluroscent</div>
  <div className='font-light inline-flex items-center justify-center m-1 px-2 py-1 text-sm border border-amber-50 rounded-2xl'>Futuristic</div>
  <div className='font-light inline-flex items-center justify-center m-1 px-2 py-1 text-sm border border-amber-50 rounded-2xl'>Jacket</div>

</div>
        </div>
      </div>

      <div className=' w-40 h-10 mt-46 ml-3 flex items-center gap-13 '>
        <div className=' w-3 h-3 ml-3'>
          <i className="ri-facebook-line text-xl font-light"></i>
        </div>
        <div className=' w-3 h-3 '>
          <i className="ri-instagram-line text-xl font-light"></i>
        </div>
        <div className=' w-3 h-3 '>
          <i className="ri-twitter-x-fill text-xl font-light"></i>
        </div>
      </div>
    </div>
  )
}

export default Left
