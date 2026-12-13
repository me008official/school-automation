"use client"
import React, { useEffect, useState } from 'react'
import Form from './component/Form'
import Header from '@/components/fixed/Header'
import Step from './component/Step'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'
import { SpinnerCustom } from '../superadmin/mainComponent/Spinner'
import Form2 from './component/Form2'
import { toast } from 'sonner'
import Form3 from './component/Form3'

export default function page() {
    const [step, setStep] = useState(0)
    const pathname = usePathname()
    const searchParms = useSearchParams()
    const router = useRouter()
    const [isLoading, setIsloading] = useState(false)
    const stepResult = searchParms.get("step")
    const [verifyField, setVerifyfield] = useState()


    useEffect(() => {
        setIsloading(true)


        const parms = new URLSearchParams(searchParms.toString())
        const findStep = searchParms.get("step")
        if (findStep === null) {
            parms.set("step", "0")
            router.replace(`${pathname}?${parms.toString()}`, { scroll: false })
        } else {
            setStep(Number(findStep))
        }
        setTimeout(() => {
            return setIsloading(false)
        }, 2000);
    }, [])

    const handelNext = () => {
        // alert(stepResult)
        if (step > 2) {
            return toast.error("Next step is not valied")
        }
        const res = step + 1

        const params = new URLSearchParams(searchParms.toString())

        params.set("step", String(res))

        router.replace(`${pathname}?${params.toString()}`, {
            scroll: false
        })
        setStep(res)
        // alert(step)
        return res
    }
    return (
        <div className='w-full flex justify-center'>
            <Header />
            <div className='main w-full mt-30 grid grid-cols-1 max-w-[1500px] justify-center'>
                {/* {isLoading && (
                    <div className="absolute inset-0 z-50 flex items-center justify-center bg-white/60 backdrop-blur-sm">
                        <SpinnerCustom />
                    </div>
                )} */}
                <div className='form'>
                    <div className='w-full sticky top-25 bg-background rounded-2xl md:rounded-none p-2 '>
                        <Step step={step} />
                    </div>
                    {step === 1 && (<Form next={handelNext} />)}
                    {step === 0 && (<Form2 next={handelNext} />)}
                    {step === 2 && (<Form3 next={handelNext} />)}

                </div>
            </div>
        </div>
    )
}
