"use client";
import React, { useState, useEffect, useRef } from 'react'

const page = () => {
    const recognitionRef = useRef(null)
    const transcriptRef = useRef("")
    const [status, setStatus] = useState("Tap and hold to speak")
    const [listening, setListening] = useState(false)

    useEffect(() => {
        if (!("webkitSpeechRecognition" in window)) {
            alert("Speech Recognition not supported!")
            return
        }

        const recognition = new window.webkitSpeechRecognition()
        recognition.lang = "en-IN"
        recognition.continuous = false
        recognition.interimResults = false

        recognition.onstart = () => {
            transcriptRef.current = ""
            setListening(true)
            setStatus("Listening...")
        }

        recognition.onresult = (e) => {
            let finalText = ""
            for (let i = e.resultIndex; i < e.results.length; i++) {
                if (e.results[i].isFinal) {
                    finalText += e.results[i][0].transcript + " "
                }
            }
            transcriptRef.current += finalText
        }

        recognition.onend = async () => {
            setListening(false)
            const text = transcriptRef.current.trim()

            if (!text) {
                setStatus("Tap and hold to speak")
                return
            }

            setStatus("Thinking...")

            const res = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ message: text })
            })

            const data = await res.json()
            speak(data.reply)
            setStatus("Tap and hold to speak")
        }

        recognition.onerror = () => {
            setListening(false)
            setStatus("Tap and hold to speak")
        }

        recognitionRef.current = recognition
    }, [])

    const startListening = () => {
        if (!listening && recognitionRef.current) {
            recognitionRef.current.start()
        }
    }

    const stopListening = () => {
        if (listening && recognitionRef.current) {
            recognitionRef.current.stop()
        }
    }

    const speak = (text) => {
        window.speechSynthesis.cancel()

        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = 'en-GB'      // UK accent feels more "Jarvis"
        utterance.rate = 0.9          // slightly slower = calm AI
        utterance.pitch = 0.5        // deeper voice

        const voices = window.speechSynthesis.getVoices()

        const maleVoice =
            voices.find(v => v.name.includes("Google UK English Male")) ||
            voices.find(v => v.name.includes("Microsoft David")) ||
            voices.find(v => v.name.includes("Daniel")) ||
            voices.find(v => v.lang === 'en-GB')

        if (maleVoice) {
            utterance.voice = maleVoice
        }

        window.speechSynthesis.speak(utterance)
    }

    return (
        <div className="w-[90vw] mx-auto mt-10">
            <div className="bg-black text-white rounded-4xl 
                  sticky top-[80px] h-[calc(100vh-120px)] 
                  overflow-y-auto p-4 custom-scrollbar">
                <div className='flex gap-[20px] flex-col justify-center items-center'>
                    <h1 className='text-center text-2xl font-bold text-white'>
                        Your AI-Financial Assistant
                    </h1>

                    <button
                        onMouseDown={startListening}
                        onMouseUp={stopListening}
                        onTouchStart={startListening}
                        onTouchEnd={stopListening}
                        className='p-2 split cursor-pointer rounded-2xl text-white font-bold border border-white bg-black'
                    >
                        {listening ? "Release to send" : "Tap and hold to speak"}
                    </button>

                    <p className='text-center font-bold text-white'>
                        Status: {status}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default page
