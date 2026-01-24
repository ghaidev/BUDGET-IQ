"use client";
import React, { useState } from "react"
import { db } from "../config/firebase"
import { collection, addDoc } from "firebase/firestore"

const Page = () => {
    const [phone1, setPhone1] = useState("")
    const [email2, setEmail2] = useState("")
    const [query, setQuery] = useState("")
    const [feedback, setFeedback] = useState("")

    const collectionreference = collection(db, "Contact Form")


    const Submit = async () => {
        if (!phone1 || !email2 || !query) {
            alert("Please fill the required fields!")
            return
        }

        const phoneRegex = /^[0-9]{10}$/
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

        if (!phoneRegex.test(phone1)) {
            alert("Please enter your phone number correctly!")
            setPhone1("")
            return
        }
        if (!emailRegex.test(email2)) {
            alert("Please enter your E-mail correctly!")
            setEmail2("")
            return
        }

        try {
            await addDoc(collectionreference, {
                PhoneNumber: phone1,
                E_mail: email2,
                Query: query,
                Feedback: feedback
            })
            alert("Form submitted successfully!")
        } catch (err) {
            console.log(err)
        }

    }


    return (
        <div className="w-[90vw] mx-auto mt-10">
            <div className="bg-black text-white rounded-4xl 
                  sticky top-[80px] h-[calc(100vh-120px)] 
                  overflow-y-auto p-4 custom-scrollbar">
                <div className="flex flex-col  mx-auto sm:w-[500px]  gap-[15px] items-center border-2 border-white w-[80vw] h-[75vh]  rounded-2xl">
                    <h1 className="pt-2 text-[15px] heading font-bold ">Contact Form</h1>
                    <input className="sm:w-[400px] border border-white w-[65vw] p-2 rounded-2xl"
                        placeholder="Phone number:" type='tel' onChange={(e) => setPhone1(e.target.value)} value={phone1} />
                    <input className="sm:w-[400px] border border-white w-[65vw] p-2 rounded-2xl"
                        placeholder="E-mail:" type='email' onChange={(e) => setEmail2(e.target.value)} value={email2} />
                    <textarea className="sm:w-[400px] border border-white w-[65vw] h-[100px] p-2 rounded-2xl"
                        placeholder="Query/Complaint:" onChange={(e) => setQuery(e.target.value)} value={query}></textarea>
                    <textarea className="sm:w-[400px] border border-white w-[65vw] h-[100px] p-2 rounded-2xl"
                        placeholder="Feedback(optional):" onChange={(e) => setFeedback(e.target.value)} value={feedback}></textarea>
                    <button className="sm:w-[400px] cursor-pointer border-2 border-white  w-[65vw] bg-[#1B1B1B] button font-bold rounded-2xl p-2 justify-center items-center " onClick={Submit} >Submit form</button>

                </div>
            </div>
        </div>

    )
}

export default Page
