import Basicalert from '@/components/Basicalert'
import Header from '@/components/fixed/Header'
import Hero from '@/components/Hero'
import React from 'react'

export default function page() {
  return (
    <div>
      <Header />
      <Hero/>
      <Basicalert/>
    </div>
  )
}
