"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";


export default function Home() {
  useEffect(() => {
    if ("Notification" in window) {
      Notification.requestPermission()
    }
  }, [])

  return (
    <div className="w-[90vw] mx-auto mt-10">
      <div className="bg-black text-white rounded-4xl 
                      sticky top-[80px] h-[calc(100vh-120px)] 
                      overflow-y-auto p-4 custom-scrollbar">
        <div className="space-y-4 ">
          <div className="bg-[#00FFAE] rounded-2xl">
            <h1 className="text-2xl text-black font-bold text-center">BUDGETIQ -- Smart Finance.Simplified Life.</h1>
          </div>
          <h3 className=" mt-[30px] text-[18px] font-bold">Take Control of Your Money -- The Smart Way</h3>
          <h5 className="font-bold">BUDGETIQ helps the user track his/her expenses, manage EMI&apos;s and visualize his/her finances -- Everything in one Intelligent Space.</h5>
          <Link href="/Login">
            <button className="button  cursor-pointer font-bold bg-green-400 p-1 pl-2 pr-2 rounded-2xl text-black border-2 border-amber-50" >Get started</button>
          </Link>
          <h2 className="font-bold mt-5 text-[20px] text-center">Get Insights in the form of Charts</h2>
          <Image alt="barchartimage1" className="mt-5 border-2 border-white rounded-2xl m-auto" width={600} height={700} src="/photo.png" />
          <Image alt="barchartimage2" className="mt-10  border-2 border-white rounded-2xl m-auto" width={600} height={700} src="/photo1.png" />
          <Image alt="barchartimage3" className="mt-10  border-2 border-white rounded-2xl m-auto" width={400} height={500} src="/piechartphoto.png" />
        </div>


        <div className="ml-[20px]  mt-[30px] text-white">
          <h3 className="text-[20px] text-red-500 font-bold">Managing Money Shouldn&apos;t Be This hard!</h3>
          <h6 className="mt-[10px]">Most people earn money but don&apos;t truly know:</h6>
          <ul className="text-[14px] list-disc ml-[22px]">
            <li>Where their money goes every month</li>
            <li>How much they can actually save</li>
            <li>How EMIs affect their future finances</li>
          </ul>
          <h5 className="font-bold mt-[20px]">Manual tracking, notes and guesswork lead to poor decisions and financial stress. But we fix all of that.</h5>

          <h3 className="text-[20px] mt-[30px] text-green-400 font-bold">One App. Complete Financial Visibility.</h3>
          <h6 className="mt-[10px]">Our finance app brings all your financial data together and turns it into clear, actionable insights.</h6>
          <ul className="list-disc ml-[22px] text-[14px]">
            <li>No complexity.</li>
            <li>No financial jargon.</li>
            <li>Just clarity.</li>
          </ul>

          <div className="bg-red-500 mt-[35px] h-[2px] w-full rounded-2xl"></div>
          <h3 className="text-[25px] text-center mt-[20px] text-green-400 font-bold">Track Your EMI&apos;s & Loan With Our Free To Use EMI Calculator.</h3>
          <h6 className="text-center font-bold text-[18px]">Never lose track of EMI&apos;s again.</h6>
          <ul className=" text-center">
            <li className="mt-[10px]">Add all your EMI&apos;s in one place</li>
            <li>See monthly EMI burden</li>
          </ul>
          <div className="items-center flex justify-center mt-[14px]">
            <Link href="/Emicalculator">
              <button className="button  relative cursor-pointer font-bold bg-green-400 p-1 pl-2 pr-7 rounded-2xl text-black border-2 border-amber-50" ><Image alt="emi_calculator" className="absolute right-1 top-[10px]" src="/RightArrow.png" width={18} height={18} />Try This</button>
            </Link>
          </div>
          <div className="bg-green-400 mt-[20px] h-[2px] w-full rounded-2xl"></div>

          <h3 className="text-[25px] text-center mt-[20px] text-red-500 font-bold">Get AI-Insights On Your Expenses Based On Your Income</h3>
          <h6 className="text-center font-bold text-[18px]">Get advice from your artificial finance manager. Just enter your:</h6>
          <ul className="text-center">
            <li className="mt-[10px]">Monthly Income</li>
            <li>Monthly Expenses</li>
            <li>Monthly EMI&apos;s</li>
          </ul>
          <div className="bg-red-500 mt-[20px] h-[2px] w-full rounded-2xl"></div>
        </div>

        <h3 className="text-[25px] text-center mt-[20px] text-green-400 font-bold" >Having Problem While Splitting Bill? Don&apos;t Worry We Have Solution For You!</h3>
        <h6 className="text-center font-bold text-[18px]" >Use our in-built Bill-splitter now!</h6>
        <div className="items-center flex justify-center mt-[14px]">
          <Link href="/billsplitter">
            <button className="button  relative cursor-pointer font-bold bg-green-400 p-1 pl-2 pr-7 rounded-2xl text-black border-2 border-amber-50" ><Image alt="bill_splitter" className="absolute right-1 top-[10px]" src="/RightArrow.png" width={18} height={18} />Bill-splitter</button>
          </Link>
        </div>

      </div>
    </div>
  );
}
