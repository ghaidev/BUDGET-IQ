"use client";
import React, { useEffect, useState, useRef } from "react"
import { Auth, db, storage } from "../config/firebase"
import { onAuthStateChanged } from "firebase/auth"
import { useRouter } from "next/navigation"
import { getDocs, collection, addDoc, deleteDoc, updateDoc, doc } from "firebase/firestore"
import { ref, uploadBytes } from "firebase/storage"
import { Bar } from "react-chartjs-2"
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, Colors } from "chart.js"
import dynamic from "next/dynamic"
import AiInsights from "../components/AiInsights"
import { toPng } from "html-to-image"
import Image from "next/image";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, Colors)
ChartJS.unregister(Colors)

ChartJS.defaults.color = "#ffffff"
ChartJS.defaults.borderColor = "rgba(255,255,255,0.2)"

const Dashboard = () => {
  const areaRef = useRef(null)

  const [artificial, setArtificial] = useState(false)
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const router = useRouter()

  const [hidebtn, setHidebtn] = useState(false)
  const [hidesubmit, setHidesubmit] = useState(true)
  const [newentry, setNewentry] = useState(false)
  const [download, setDownload] = useState(false)

  const [income, setIncome] = useState("")
  const [expense, setExpense] = useState("")
  const [emi, setEmi] = useState("")

  const [groceries, setGroceries] = useState("")
  const [entertainment, setEntertainment] = useState("")
  const [monthlyrent, setMonthlyrent] = useState("")

  const [showChart, setShowChart] = useState(false)
  const [expensetoggle, setExpensetoggle] = useState(true)

  const BarChart = dynamic(() => import("react-chartjs-2").then(mod => mod.Bar), {
    ssr: false,
  })

  const currentMonthData = {
    income: Number(income) || 0,
    expenses: {
      total: Number(expense) || 0,
      groceries: Number(groceries) || 0,
      entertainment: Number(entertainment) || 0,
      rent: Number(monthlyrent) || 0,
    },
    emi: Number(emi) || 0
  }

  const chartData = {
    labels: ["Income", "Expenses", "EMI's"],
    datasets: [
      {
        label: "Monthly Budget",
        data: [Number(income) || 0, Number(expense) || 0, Number(emi) || 0],
        backgroundColor: ["#4ade80", Number(income) > Number(expense) ? "green" : "red", "#60a5fa"],
        borderWidth: 3,
        borderColor: "white"
      }
    ]
  }

  const chartData_2 = {
    labels: ["Groceries", "Entertainment", "Monthly Rent"],
    datasets: [
      {
        label: `Expense Breakdown of ₹${expense}`,
        data: [Number(groceries) || 0, Number(entertainment) || 0, Number(monthlyrent)],
        backgroundColor: ["green", Number(groceries) + Number(monthlyrent) < Number(entertainment) ? "red" : "#00D5FF", "orange"],
        borderWidth: 3,
        borderColor: "white"
      }
    ]
  }

  const chartOptions = {
    responsive: true,
    plugins: {
      legend: { labels: { color: "white" } },
      title: { display: true, text: "Monthly Budget Overview", color: "white", font: { size: 10 } },
      tooltip: { bodyColor: "white", titleColor: "white" }
    },
    scales: {
      x: { ticks: { color: "white" }, grid: { color: "rgba(255,255,255,0.2)" } },
      y: { ticks: { color: "white" }, grid: { color: "rgba(255,255,255,0.2)" } }
    }
  }

  const chartOptions_2 = chartOptions
  const collectionreference = collection(db, "Expense data")

  const onSubmitdata = async () => {
    setHidebtn(true)
    setHidesubmit(false)
    setNewentry(true)
    setShowChart(true)
    setArtificial(true)
    setDownload(!download)
    try {
      if (!user) return;
      await addDoc(collectionreference, {
        Email: user.email,
        Expenses: expense,
        Income: income,
        Monthly_EMI: emi,
        Groceries: groceries,
        Entertainment: entertainment,
        MonthlyRent: monthlyrent
      })
    } catch (err) {
      console.error(err)
    }
  }

  const clicker = () => {
    setHidesubmit(true)
    setHidebtn(false)
    setNewentry(false)
    setShowChart(false)
    setEmi("")
    setExpense("")
    setIncome("")
    setGroceries("")
    setEntertainment("")
    setMonthlyrent("")
  }

  const seeChart = () => {
    setShowChart(!showChart)
  }

  const downloadData = async () => {
    const node = areaRef.current
    if (!node) return
    try {
      const dataUrl = await toPng(node, { cacheBust: true })
      const link = document.createElement("a")
      link.download = "BUDGET-IQ USER (BUDGET)DETAILS.png"
      link.href = dataUrl
      link.click()
    } catch (err) {
      console.error("Screenshot failed:", err)
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(Auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser)
        setLoading(false)
      } else {
        router.push("/Login")
      }
    })
    return () => unsubscribe()
  }, [router])

  if (loading) return <p className="text-center text-white mt-10">Loading...</p>

  return (
    <div ref={areaRef} className="w-[95vw] lg:w-[90vw] mx-auto mt-6">
      <div className="bg-black text-white rounded-4xl sticky top-[80px] h-[calc(100vh-120px)] overflow-y-auto p-4 sm:p-6 custom-scrollbar relative">

        {download &&
          <button onClick={downloadData}>
            <Image alt="download_image" className="cursor-pointer absolute right-4 sm:right-6 top-4 sm:top-6" src="/downloadBtn.png" width={50} height={50} />
          </button>
        }

        <div className="space-y-4 flex flex-col">
          <h1 className="text-center font-bold text-lg sm:text-xl lg:text-2xl">
            YOU ARE ABOUT TO SEE YOUR MONTHLY BUDGET STRATEGY GETTING EXPOSED
          </h1>

          <h3 className="font-bold text-lg sm:text-xl px-4 sm:px-8 lg:px-[110px] pt-4">
            Enter your monthly budget plan here:
          </h3>

          <div className="flex flex-col gap-3 px-4 sm:px-8 lg:px-[110px] pt-3">
            <input className="w-[80vw] sm:w-[300px] border border-white rounded-2xl p-1" value={income} onChange={(e) => setIncome(e.target.value)} placeholder="Monthly income:" />

            <div className="mt-2">
              <input className="w-[80vw] sm:w-[300px] border border-white rounded-2xl p-1" value={expense} onChange={(e) => setExpense(e.target.value)} placeholder="Total monthly expense:" />

              <button onClick={() => setExpensetoggle(!expensetoggle)}>
                <Image className={`ml-2 cursor-pointer mt-1 transform transition-transform duration-300 ease-in-out ${expensetoggle ? "rotate-180" : "rotate-0"
                  }`} src="/down_arrow.png" width={20} height={20} alt="popup_icon" />
              </button>

              <div className={`flex flex-col transition-all ${expensetoggle ? "max-h-96 opacity-100 mt-3" : "max-h-0 opacity-0"}`}>
                <input className="w-full sm:w-[200px] border border-white rounded-2xl mt-3 sm:ml-5 p-1" value={groceries} onChange={(e) => setGroceries(e.target.value)} placeholder="Groceries:" />
                <input className="w-full sm:w-[200px] border border-white rounded-2xl mt-3 sm:ml-5 p-1" value={entertainment} onChange={(e) => setEntertainment(e.target.value)} placeholder="Entertainment:" />
                <input className="w-full sm:w-[200px] border border-white rounded-2xl mt-3 sm:ml-5 p-1" value={monthlyrent} onChange={(e) => setMonthlyrent(e.target.value)} placeholder="Monthly rent:" />
              </div>
            </div>
          </div>

          <input className="w-[80vw] sm:w-[300px] border border-white rounded-2xl p-1 mx-4 sm:mx-8 lg:ml-[110px]" value={emi} onChange={(e) => setEmi(e.target.value)} placeholder="Total monthly EMI&apos;s:" />
        </div>

        {hidesubmit && <button className="bg-blue-600 p-1 font-bold btn cursor-pointer px-2.5 rounded-lg ml-4 mt-4 sm:ml-8 lg:ml-[110px]" onClick={onSubmitdata}>Submit</button>}
        {hidebtn && <button className="bg-blue-600 p-1 font-bold px-2.5 btn mt-4 cursor-pointer rounded-lg ml-4 sm:ml-8 lg:ml-[110px]" onClick={seeChart}>Hide chart</button>}
        {newentry && <button className="bg-blue-600 p-1 font-bold btn px-2.5 mt-4 cursor-pointer rounded-lg ml-4 sm:ml-8 lg:ml-[55px]" onClick={clicker}>Create a new entry</button>}

        {showChart && (
          <div>
            <div className="bg-black text-white border-2 border-white rounded-2xl p-4 mt-10 mx-4 sm:mx-7">
              <Bar data={chartData} options={chartOptions} />
            </div>

            <div className="bg-black text-white border-2 border-white rounded-2xl p-4 mt-10 mx-4 sm:mx-7">
              <Bar data={chartData_2} options={chartOptions_2} />
            </div>

            {artificial && <AiInsights userData={currentMonthData} />}
          </div>
        )}
      </div>
    </div>
  )
}

export default Dashboard
