import React from 'react'
import { Input } from './ui/input'

export default function Search() {
  return (
    <div className='w-full'>
      <Input type={"text"} placeholder={"Enter Your Query"} className={"bg-white h-14 px-8 rounded-full"}/>
    </div>
  )
}
