"use client";
import React, { useState } from "react"
import Image from "next/image";

const page = () => {
  const [total, setTotal] = useState("")
  const [people, setPeople] = useState("")
  const [showPercent, setShowPercent] = useState(false)
  const [percent, setPercent] = useState([])
  const [result, setResult] = useState([])
  const [reset, setReset] = useState(false)

  function setPriorities() {
    try {
      let count = Number(people)
      if (count <= 0) return
      setPercent(Array(count).fill(0))
      setShowPercent(true)
      setResult([])
    } catch (err) {
      alert("Please enter your information properly.Only non-decimal numbers are allowed!")
      setPeople("")
      setTotal("")
      return
    }
  }

  function changePercent(index, value) {
    try {
      let copy = [...percent]
      copy[index] = Number(value)
      setPercent(copy)
    } catch (err) {
      alert("Please enter your information properly.Only non-decimal numbers are allowed!")
      setPeople("")
      setTotal("")
      return
    }
  }

  function equalSplit() {
    try {
      let share = Number(total) / Number(people)
      setResult(Array(Number(people)).fill(share))
      setShowPercent(false)
    } catch (err) {
      alert("Please enter your information properly.Only non-decimal numbers are allowed!")
      setPeople("")
      setTotal("")
      return
    }
  }

  function calculateSplit() {
    try {
      let sum = percent.reduce((a, b) => a + b, 0)
      if (sum !== 100) return
      setResult(percent.map(p => (p / 100) * Number(total)))
    } catch (err) {
      alert("Please enter your information properly.Only non-decimal numbers are allowed!")
      setPeople("")
      setTotal("")
      return
    }
  }

  const reset1 = () => {
    setTotal("")
    setPeople("")
    setShowPercent(false)
    setPercent([])
    setResult([])
    setReset(!reset)
  }

  return (
    <div className="w-[90vw] mx-auto mt-10">
      <div className="bg-black text-white rounded-4xl sticky top-[80px] h-[calc(100vh-120px)] overflow-y-auto p-4 custom-scrollbar">

        <div className="flex flex-col items-center gap-3">
          <h1 className="text-[16px] sm:text-[18px] md:text-[21px] font-bold text-center">
            SPLIT YOUR BILL WITHIN SECONDS!
          </h1>
          <button onClick={reset1} className="cursor-pointer">
            <Image alt="reset_bill_splitter"
              src="/reset.png"
              width={25} height={25}
              className={`transform transition-transform duration-300 ${reset ? "rotate-180" : "rotate-0"}`}
            />
          </button>
        </div>

        <div className="flex flex-col items-center text-center mt-6">
          <h3 className="text-[14px] sm:text-[16px] md:text-[18px]">
            Please enter the following details:
          </h3>

          <input
            className="border border-white rounded-2xl w-full max-w-[260px] sm:max-w-[225px] p-2 mt-6"
            placeholder="Enter total amount"
            value={total}
            onChange={(e) => setTotal(e.target.value)}
          />

          <input
            className="border border-white rounded-2xl w-full max-w-[260px] sm:max-w-[225px] p-2 mt-3"
            placeholder="Enter number of people"
            value={people}
            onChange={(e) => setPeople(e.target.value)}
          />

          <div className="flex flex-col gap-4 mt-4 w-full items-center">
            <button
              className="border split border-white rounded-2xl p-2 bg-[#50484823]
               w-full max-w-[260px] sm:max-w-[225px]"
              onClick={equalSplit}
            >
              Equal split
            </button>

            <button
              className="border border-white split rounded-2xl p-2 bg-[#50484823]
               w-full max-w-[260px] sm:max-w-[225px]"
              onClick={setPriorities}
            >
              Set priorities
            </button>
          </div>


          {showPercent && (
            <div className="mt-4 flex flex-col items-center">
              {percent.map((p, i) => (
                <input
                  key={i}
                  className="border border-white rounded-2xl w-full max-w-[260px] sm:max-w-[225px] p-2 mt-2"
                  placeholder={`Person ${i + 1} %`}
                  value={p}
                  onChange={(e) => changePercent(i, e.target.value)}
                />
              ))}
              <button
                className="border-2 border-white rounded-2xl p-2 font-bold mt-4 w-full max-w-[260px] sm:max-w-[225px]"
                onClick={calculateSplit}
              >
                Calculate
              </button>
            </div>
          )}

          <div className="mt-6 w-full max-w-[260px] sm:max-w-[200px] h-[160px] sm:h-[200px] flex items-center justify-center">
            {result.length > 0 && (
              <div>
                {result.map((r, i) => (
                  <p key={i}>
                    Person {i + 1} pays ₹{r.toFixed(2)}
                  </p>
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  )
}

export default page
