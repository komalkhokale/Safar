import React from 'react'
import Image from 'next/image'

function Homeadvertise() {
  return (
    <>
    <div className="mx-auto max-w-[1400px]">
  {/* <Image
    src="/media/home/home-advertisements.jpg"
    alt="advertise"
    width={1920}
    height={1080} 
    className="w-full h-auto"
  /> */}
        <img src="/media/home/home-advertisements.jpg" alt="" className='w-[90vw] flex items-center justify-center mx-auto rounded-2xl h-auto'/>
</div>
    
    </> 
  )
}

export default Homeadvertise