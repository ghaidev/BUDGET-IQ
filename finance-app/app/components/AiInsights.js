"use client";
import React from 'react'
import { useState } from 'react'
import Link from 'next/link';


export default function AiInsights({ userData }) {

  const [aitext, setAitext] = useState("")
  const [loading, setLoading] = useState(false)

  const getAiInsights = async () => {
    setLoading(true)
    try {
      const res = await fetch("/api/ai-insight", {
        method: "POST",
        headers: { "Content-type": "application/json" },
        body: JSON.stringify({ userData }),
      });
      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setAitext(data.insights);
    } catch (err) {
      console.error(err)
      setAitext("⚠️ Failed to fetch insights. Please try again later.");
    }
    setLoading(false)
  }

  return (
    <div className="mt-8 ">
      <h1 className=" ml-5 text-3xl">AI Smart Insights</h1>
      <button className="bg-blue-600  ml-5  p-1 font-bold px-2.5 rounded-lg cursor-pointer mt-2  btn" onClick={getAiInsights}>{loading ? "Thinking..." : "Get Insights"}</button>
      <pre className="ml-5 mt-[10px] whitespace-pre-line">{aitext}</pre>
      <Link href="/chatbot">
        <button className="text-white split border mt-5 pl-2 pr-2 ml-5 cursor-pointer rounded-lg p-1 border-white bg-[#0000008f]">Get advice from our AI Counseller</button>
      </Link>
    </div>
  )
}

