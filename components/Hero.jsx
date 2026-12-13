import Image from 'next/image'
import React from 'react'
import { Button } from './ui/button'

export default function Hero() {

  const button = [
    {
      id: 1,
      label: "Tour Now",
      type: [
        {
          bg: "primary",
          varient: "defualt"
        }
      ],
      status: "false"
    },
    {
      id: 2,
      label: "View Achivemnet",
      type: [
        {
          bg: "secondary",
          varient: "outline"
        }
      ],
      status: true,
    }
  ]
  return (
    <div className='w-full flex justify-center items-center '>
      <div className="bg-image w-full h-[90vh] overflow-hidden">
        <div className="overlay-effect w-full h-full bg-black/30 absolute"></div>
        <Image className='w-full object-cover h-full -z-1' alt='City scholl Backgrund heropage image 1200x1200 px' src={"/hero-page-1200x1200.jpg"} width={500} height={500} />
      </div>
      <div className="center-top-contnet absolute scale-110 grid  gap-6">
        <div className="main-content grid gap-4 text-6xl font-bold text-center text-white max-w-[1200px]">
          <h2>Our Facilites Required Your Childreen</h2>
          <p className='text-2xl font-normal'>Because We Provied Best Updated Sylabus For Advanced Ready Careear</p>
        </div>
        <div className="button w-full flex justify-center ">
          <div className="main flex gap-4">
            {button.map((item, index) => (
              <Button key={index} className={`bg-${item.type.map((a) => a.bg)} px-4 py-2 cursor-pointer`} variant={item.type}>{item.label}</Button>
            ))}
          </div>

        </div>
      </div>
    </div>
  )
}
