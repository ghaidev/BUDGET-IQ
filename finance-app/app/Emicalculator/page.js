"use client";
import React from 'react'
import { useState } from 'react'
import { Pie } from "react-chartjs-2"
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend
} from "chart.js"
import Image from 'next/image';

ChartJS.register(ArcElement, Tooltip, Legend)

const page = () => {
    const [principal, setPrincipal] = useState("")
    const [rate, setRate] = useState("")
    const [years, setYears] = useState("")
    const [emi, setEmi] = useState("")
    const [totalInterest, setTotalInterest] = useState("")
    const [totalPayment, setTotalPayment] = useState("")
    const [resetbtn, setResetbtn] = useState(false)

    const [visible, setVisible] = useState(false)

    const calculate = () => {
        const P = Number(principal)
        const R = Number(rate) / 12 / 100
        const N = Number(years) * 12

        if (!P || !R || !N) {
            alert("Please fill all fields correctly!")
            return
        }

        // EMI formula: EMI = [P * R * (1 + R)^N] / [(1 + R)^N - 1]
        const EMI = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1)

        const total = EMI * N
        const interest = total - P

        setEmi(Math.round(EMI))
        setTotalInterest(Math.round(interest))
        setTotalPayment(Math.round(total))

        setVisible(true)
    }



    const chartData = {
        labels: ["Principal Amount", "Total Interest"],
        datasets: [
            {
                data: [Number(principal), Number(totalInterest)],
                backgroundColor: ["#22c55e", "#ef4444"],
                borderColor: ["white"],
                borderWidth: 2,
            },
        ],
    }

    const reset = () => {
        setResetbtn(!resetbtn)
        setPrincipal("")
        setRate("")
        setYears("")
        setVisible(false)
    }



    return (
        <div className="w-[90vw] mx-auto mt-10">
            <div className="bg-black text-white rounded-4xl 
                      sticky top-[80px] h-[calc(100vh-120px)] 
                      overflow-y-auto p-4 custom-scrollbar">
                <div className={`relative mx-auto w-[80vw] md:w-[600px] ${visible?"h-[1000px]":"h-[50vh]"}  border-2 border-white rounded-2xl `}>
                    <div className='flex items-center justify-center gap-1 font-bold pt-2 sm:text-2xl text-center'>
                        EMI Calculator
                    </div>
                    <button
                        onClick={reset}
                        className="absolute top-3 right-4  sm:right-5">
                        <Image alt='reset_emi_calculator'
                            src="/reset.png"
                            width={18} height={18}
                            className={`w-[18px] pt-1 sm:w-[25px] transition-transform duration-300 cursor-pointer ${resetbtn ? "rotate-180" : "rotate-0"}`} />
                    </button>
                    <div className='flex gap-[15px] mt-4 flex-col items-center '>
                        <input onChange={(e) => setPrincipal(e.target.value)} value={principal} placeholder="Principal Amount(₹):" className="md:w-[500px] mx-auto border border-white w-[60vw] p-2 rounded-2xl"></input>
                        <input onChange={(e) => setRate(e.target.value)} value={rate} placeholder="Interest Rate(p.a.):" className="md:w-[500px] mx-auto border border-white w-[60vw] p-2 rounded-2xl"></input>
                        <input onChange={(e) => setYears(e.target.value)} value={years} placeholder="Tenure(years):" className="md:w-[500px] mx-auto border border-white w-[60vw] p-2 rounded-2xl"></input>
                        <button onClick={calculate} className="md:w-[500px] cursor-pointer border-2 border-white mx-auto w-[60vw] bg-[#1B1B1B] btn2 font-bold rounded-2xl p-2 justify-center items-center " >Get Monthly EMI</button>

                        {visible && (
                            <div className="bg-[#1B1B1B] md:w-[500px]  border-2 border-white rounded-2xl w-[60vw] mx-auto mt-4 sm:mt-10 p-5">
                                <div className="text-center font-bold text-[15px] sm:text-2xl">EMI Details</div>
                                <div className="text-center text-emerald-400 font-bold mt-1 sm:mt-3 sm:text-xl text-[15px]">
                                    Monthly EMI: ₹{emi}
                                </div>
                                <div className="text-center mt-1 sm:mt-2 text-[#ef4444]">
                                    Total Interest: ₹{totalInterest}
                                </div>
                                <div className="text-center mt-1 sm:mt-2 text-white">
                                    Total Payment: ₹{totalPayment}
                                </div>
                            </div>
                        )}

                        {visible && (
                            <div className="sm:mt-10 mt-4 flex justify-center items-center w-full">
                                <div className="w-full max-w-[400px] aspect-square">
                                    <Pie data={chartData} />
                                    <div className="text-center mt-1 sm:mt-3 text-sm text-gray-400">Principal vs Interest</div>
                                </div>
                            </div>
                        )}
                    </div>

                </div>





            </div>
        </div>
    )
}

export default page
