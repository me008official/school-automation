"use client"
import React, { useEffect, useState } from 'react'
import { Button } from './ui/button'
import { Cross, X } from 'lucide-react';


export default function Basicalert() {
    const [timeLeft, setTimeLeft] = useState({
        days: 30,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        // Set countdown end time (30 days from now)
        const endTime = Date.now() + 30 * 24 * 60 * 60 * 1000;

        const timer = setInterval(() => {
            const difference = endTime - Date.now();

            if (difference <= 0) {
                clearInterval(timer);
                setTimeLeft({
                    days: 0,
                    hours: 0,
                    minutes: 0,
                    seconds: 0,
                });
                return;
            }

            const days = Math.floor(
                difference / (1000 * 60 * 60 * 24)
            );

            const hours = Math.floor(
                (difference / (1000 * 60 * 60)) % 24
            );

            const minutes = Math.floor(
                (difference / (1000 * 60)) % 60
            );

            const seconds = Math.floor(
                (difference / 1000) % 60
            );

            setTimeLeft({ days, hours, minutes, seconds });
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const [hide, setHide] = useState(true)
    const handelHidden = () => {
        if (hide === true) {
            return setHide(false)
        } else {
            return setHide(true)
        }
    }


    return (
        <div className={`'w-full flex justify-center p-2 items-center bg-white sticky z-10 bottom-0 ${hide === true ? "visible" : "hidden"}`}>
            <div className="main w-full max-w-[1400px] flex items-center justify-between">
                <div className="left w-full flex gap-4 items-center">
                    <div className="last-date leading-tight  bg-secondary-foreground p-2 rounded-md text-center">
                        <p className='text-sm trext font-bold text-primary'>FEB</p>
                        <h3 className='text-2xl font-bold text-white'>12th</h3>
                        <p className='text-white text-sm'>Monday</p>
                    </div>
                    <div className="text-contnet text-2xl font-bold">
                        <h3><span className='text-primary'>Free </span> Admission Open</h3>
                        <p className='text-primary text-sm uppercase'>Jan 01-20 . 12 PM</p>
                    </div>
                </div>
                <div className="right flex gap-4 items-center">
                    <div className="callender flex gap-2">
                        <div className="box-a w-10 bg-secondary-foreground text-white font-bold p-4 rounded-md w-13 text-center">
                            {timeLeft.days}
                        </div>
                        <div className="box-a bg-secondary-foreground text-white font-bold p-4 rounded-md w-13 text-center">
                            {timeLeft.hours}
                        </div>
                        <div className="box-a bg-secondary-foreground text-white font-bold p-4 rounded-md w-13 text-center">
                            {timeLeft.minutes}
                        </div>
                        <div className="box-a  bg-secondary-foreground text-white font-bold p-4 rounded-md w-13 text-center">
                            {timeLeft.seconds}
                        </div>
                    </div>
                    <Button className={"bg-primary p-4 text-normal cursor-pointer"}>Book Your Seat</Button>
                </div>
            </div>
            <div onClick={()=>handelHidden()} className="close absolute top-1 right-6 bg-primary rounded-full p-1 cursor-pointer"><X size={20} /></div>
        </div>
    )
}
