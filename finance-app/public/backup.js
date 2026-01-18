'use client'
import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { Auth } from '../config/firebase'
import { onAuthStateChanged, signOut } from "firebase/auth"

const Navbar = () => {
  const pathname = usePathname()
  const [user, setUser] = useState(null)
  const router = useRouter()

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(Auth, (currentUser) => {
      setUser(currentUser)
    })
    return () => unsubscribe()
  }, [])

  const handleLogout = async () => {
    const out = window.confirm("Confirm to Logout?")
    if (out) {
      await signOut(Auth)
      router.replace("/")
    }
  }

  return (
    <nav className="
      bg-black
      w-[90vw]
      mx-auto
      mt-4 sm:mt-6 lg:mt-8
      rounded-2xl sm:rounded-full
      h-auto sm:h-12
      px-3 sm:px-6
      flex items-center
      sticky top-4 sm:top-8
      z-50
    ">
      <div className="flex items-center gap-2 sm:gap-3">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKD3t5fhBuyUWgDPYVAkiudH7KPxDlrje7_Q&s"
          alt="Budget Manager"
          className="h-6 sm:h-7 lg:h-8"
        />
        <h3 className="text-white font-bold text-xs sm:text-base lg:text-lg">
          BUDGETIQ
        </h3>
      </div>

      <ul className="
        ml-auto
        flex items-center
        gap-2 sm:gap-5 lg:gap-7
        text-white
        font-semibold
        text-[11px] sm:text-sm lg:text-base
        whitespace-nowrap
      ">
        <li>
          <Link
            href="/"
            className={pathname === "/" ? "text-red-500" : "hover:text-red-400 transition"}
          >
            Home
          </Link>
        </li>

        <li>
          <Link
            href="/Login"
            className={pathname === "/Login" ? "text-red-500" : "hover:text-red-400 transition"}
          >
            Login
          </Link>
        </li>

        {user && (
          <li>
            <Link
              href="/dashboard"
              className={pathname === "/dashboard" ? "text-red-500" : "hover:text-red-400 transition"}
            >
              Dashboard
            </Link>
          </li>
        )}

        <li>
          <Link
            href="/Contact"
            className={pathname === "/Contact" ? "text-red-500" : "hover:text-red-400 transition"}
          >
            Contact
          </Link>
        </li>

        {user && (
          <li>
            <button
              onClick={handleLogout}
              className="
                bg-red-600
                px-2 sm:px-4
                py-0.5
                rounded-full
                text-[11px] sm:text-sm
                font-bold
                hover:bg-red-700
                transition
              "
            >
              Logout
            </button>
          </li>
        )}
      </ul>
    </nav>
  )
}

export default Navbar


const speak = (text) => {
        window.speechSynthesis.cancel()

        const utterance = new SpeechSynthesisUtterance(text)
        utterance.lang = 'en-IN'
        utterance.rate = 1
        utterance.pitch = 1

        window.speechSynthesis.speak(utterance)
    }







    "use client"
    import React, { useState } from 'react'
    import { Auth, googleprovider } from '../config/firebase'
    import { signInWithEmailAndPassword, signInWithPopup } from "firebase/auth"
    import { useRouter } from 'next/navigation'
    import Link from 'next/link'
    
    const Page = () => {
      const [email, setemail] = useState("")
      const [password, setpassword] = useState("")
      const router = useRouter()
    
      console.log(Auth?.currentUser?.email)
    
      const Login = async () => {
        try {
          await signInWithEmailAndPassword(Auth, email, password)
          router.push("/dashboard")
        } catch (err) {
          alert(err.message)
          setemail("")
          setpassword("")
        }
      }
    
      const google = async () => {
        try {
          await signInWithPopup(Auth, googleprovider)
          router.push("/dashboard")
        } catch (err) {
          console.error(err)
        }
      }
    
      return (
        <div className="w-[90vw] mx-auto mt-10">
          <div className="bg-black text-white rounded-4xl 
                          sticky top-[80px] h-[calc(100vh-120px)] 
                          overflow-y-auto p-4 custom-scrollbar">
            <div className='bg-black backdrop-blur-md w-[30vw] h-[60vh] mx-auto mt-10 rounded-3xl border-2 border-white/30 flex flex-col items-center gap-2'>
              <h1 className='text-white font-bold mt-2 text-2xl'>Login here</h1>
              <input
                placeholder='Enter email'
                value={email}
                onChange={(e) => setemail(e.target.value)}
                type="email"
                className='mt-5 text-white bg-black w-[20vw] rounded-3xl p-2 border-2 border-white'
              />
              <input
                placeholder='Enter password'
                value={password}
                onChange={(e) => setpassword(e.target.value)}
                type="password"
                className='w-[20vw] rounded-3xl p-2 border-2 border-white bg-black text-white'
              />
              <button
                className='w-[20vw] rounded-3xl p-2 border-2 border-white bg-red-700 cursor-pointer font-bold text-xl mt-5 text-white'
                onClick={Login}
              >
                Login
              </button>
              <Link href="/newaccount"> <p className='text-white cursor-pointer underline'>Don't have an account, create one</p></Link>
              <button
                className='w-[20vw] rounded-3xl p-2 border-2 border-white cursor-pointer bg-white relative font-bold text-xl mt-5 text-black'
                onClick={google}
              >
                Continue with Google
                <span><img className="absolute right-3 bottom-3" src="/google.png" width={20} /></span>
              </button>
            </div>
          </div>
        </div>
      )
    }
    
    export default Page




    "use client"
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
    
    
    ChartJS.register(
      CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, Colors
    )
    
    ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, Colors);
    
    // ✅ Then unregister the Colors plugin to avoid lab() color errors
    ChartJS.unregister(Colors);
    
    // ✅ Safe global defaults
    ChartJS.defaults.color = "#ffffff";
    ChartJS.defaults.borderColor = "rgba(255,255,255,0.2)";
    
    
    
    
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
    
      //const [expensedata, setExpensedata] = useState([])
    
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
          legend: {
            labels: {
              color: "white" // legend text
            }
          },
          title: {
            display: true,
            text: "Monthly Budget Overview",
            color: "white",
            font: {
              size: 10
            }
          },
          tooltip: {
            bodyColor: "white",   // tooltip text
            titleColor: "white"   // tooltip title
          }
        },
        scales: {
          x: {
            ticks: { color: "white" }, // x-axis labels
            grid: { color: "rgba(255,255,255,0.2)" } // optional: grid color
          },
          y: {
            ticks: { color: "white" }, // y-axis labels
            grid: { color: "rgba(255,255,255,0.2)" }
          }
        }
      }
    
      const chartOptions_2 = {
        responsive: true,
        plugins: {
          legend: {
            labels: {
              color: "white" // legend text
            }
          },
          title: {
            display: true,
            text: "Monthly Budget Overview",
            color: "white",
            font: {
              size: 10
            }
          },
          tooltip: {
            bodyColor: "white",   // tooltip text
            titleColor: "white"   // tooltip title
          }
        },
        scales: {
          x: {
            ticks: { color: "white" }, // x-axis labels
            grid: { color: "rgba(255,255,255,0.2)" } // optional: grid color
          },
          y: {
            ticks: { color: "white" }, // y-axis labels
            grid: { color: "rgba(255,255,255,0.2)" }
          }
        }
      }
    
    
    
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
          const node=areaRef.current
          if(!node) return;
    
          try{
            const dataUrl=await toPng(node,{cacheBust:true})
            const link=document.createElement("a")
            link.download="BUDGET-IQ USER (BUDGET)DETAILS.png"
            link.href=dataUrl
            link.click()
          }catch(err){
            console.error("Screenshot failed:",err)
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
        <div ref={areaRef} className="w-[90vw] relative mx-auto mt-10">
          <div  className="bg-black text-white rounded-4xl 
                          sticky top-[80px] h-[calc(100vh-120px)] 
                          overflow-y-auto p-4 custom-scrollbar">
                            {download &&
                <button  onClick={downloadData}><img className="cursor-pointer absolute right-[30px] top-[25px]"  src="downloadBtn.png" width={50}  alt="Download"/></button>
              }
             
            <div  className="space-y-4 flex  flex-col">
              <h1 className="text-center font-bold text-2xl">YOU ARE ABOUT TO SEE YOUR MONTHLY BUDGET STRATEGY GETTING EXPOSED</h1>
              
    
              <h3 className="items-center justify-start pl-[110px] pt-4 flex font-bold text-2xl">Enter your monthly budget plan here:</h3>
              <div className="flex flex-col gap-3 justify-center items-start pl-[110px] pt-3">
                <input placeholder="Enter your monthly income" className="w-[300px] border border-white rounded-2xl p-1" value={income} onChange={(e) => setIncome(e.target.value)}></input>
                <div className="mt-2">
                  <label id="income"></label>
                  <input
                    value={expense}
                    placeholder="Enter your total monthly expense"
                    onChange={(e) => setExpense(e.target.value)}
                    className="w-[300px] border border-white rounded-2xl p-1"
                  />
    
                  <button onClick={() => setExpensetoggle(!expensetoggle)}>
                    <img
                      className={`ml-2 cursor-pointer transform transition-transform duration-300 ${expensetoggle ? "rotate-180" : "rotate-0"
                        }`}
                      src="/down_arrow.png"
                      width={20}
                    />
                  </button>
    
                  <div
                    className={`flex flex-col overflow-hidden transition-all duration-500 ease-in-out ${expensetoggle ? "max-h-96 opacity-100 mt-3" : "max-h-0 opacity-0"
                      }`}
                  >
                    <input
                      value={groceries}
                      onChange={(e) => setGroceries(e.target.value)}
                      placeholder="Groceries"
                      className="w-[200px] border border-white rounded-2xl mt-3 ml-5 p-1"
                    />
                    <input
                      value={entertainment}
                      onChange={(e) => setEntertainment(e.target.value)}
                      placeholder="Entertainment"
                      className="w-[200px] border border-white rounded-2xl mt-3 ml-5 p-1"
                    />
                    <input
                      value={monthlyrent}
                      onChange={(e) => setMonthlyrent(e.target.value)}
                      placeholder="Monthly rent"
                      className="w-[200px] mb-2 border border-white rounded-2xl mt-3 ml-5 p-1"
                    />
                  </div>
                </div>
              </div>
              <input value={emi} placeholder="Enter your total monthly EMI's" className="w-[300px] border border-white ml-27 mt-1  rounded-2xl p-1" onChange={(e) => setEmi(e.target.value)}></input>
              <label id="emi"></label>
            </div>
    
            {hidesubmit &&
              <button className="bg-blue-600  p-1 font-bold px-2.5 rounded-lg cursor-pointer ml-[110px] btn" onClick={onSubmitdata}>Submit</button>}
            {hidebtn &&
              <button className="bg-blue-600  p-1 font-bold px-2.5 rounded-lg cursor-pointer ml-[110px] btn " onClick={seeChart}>Hide chart</button>}
            {newentry &&
              <button className="bg-blue-600  p-1 font-bold px-2.5 rounded-lg cursor-pointer ml-[55px] btn " onClick={clicker}>Create a new entry</button>}
    
             
            {showChart && (
              <>
              <div ref={areaRef}>
              
                <div >
                  <div  className="bg-black text-white border-2 border-white rounded-2xl p-4 mt-10 ml-7 mr-7">
                    <Bar data={chartData} options={chartOptions} /> 
                  </div>
    
                  <div  className="bg-black mt-10 text-white border-2 border-white rounded-2xl p-4  ml-7 mr-7">
                    <Bar data={chartData_2} options={chartOptions_2} />
                  </div>
                </div>
                
                <div>
                {artificial &&
                  <AiInsights userData={currentMonthData} />
                }
                </div>
              </div>
              </>
            )}
    
          </div>
        </div>
    
      )
    }
    
    export default Dashboard
    
    
    
    
    
    
    <div className="w-[90vw] mx-auto mt-10">
            <div className="bg-black text-white rounded-4xl 
                  sticky top-[80px] h-[calc(100vh-120px)] 
                  overflow-y-auto p-4 custom-scrollbar">
                <div className="flex justify-center items-start border-2 rounded-2xl border-white w-[600px] h-[600px] mx-auto pt-5">
                    <div className='flex flex-col gap-[25px]'>
                        <h1 className='text-2xl text-white font-bold mx auto text-center'>Contact Form</h1>
                        <input className="border border-white w-[500px] p-2 rounded-2xl"
                            placeholder="Enter your phone number:" type='tel' onChange={(e) => setPhone1(e.target.value)} value={phone1} />
                        <input className="border border-white w-[500px] p-2 rounded-2xl"
                            placeholder="Enter your E-mail:" type='email' onChange={(e) => setEmail2(e.target.value)} value={email2}/>
                        <textarea className="border border-white w-[500px] h-[100px] p-2 rounded-2xl"
                            placeholder="Enter your Query/Complaint:" onChange={(e) => setQuery(e.target.value)} value={query}></textarea>
                        <textarea className="border border-white w-[500px] h-[100px] p-2 rounded-2xl"
                            placeholder="Your Feedback(optional):" onChange={(e) => setFeedback(e.target.value)} value={feedback}></textarea>
                        <button className="cursor-pointer border-2 border-white  w-[500px] bg-[#1B1B1B] button font-bold rounded-2xl p-2 justify-center items-center " onClick={Submit} >Submit form</button>
                    </div>
                </div>
            </div>
        </div>







 <div className="w-[90vw] mx-auto mt-10">
            <div className="bg-black text-white rounded-4xl 
                      sticky top-[80px] h-[calc(100vh-120px)] 
                      overflow-y-auto p-4 custom-scrollbar">
                <div className="space-y-4">
                    <div className="border-4 rounded-2xl relative border-white w-[600px] h-[1200px] items-center justify-center m-auto">
                        <div className="text-3xl  ml-[200px] mt-5 justify-center items-center text-white font-bold">EMI Calculator
                            <button onClick={reset}>
                            <img  className={` transform transition-transform duration-300 absolute right-[30px] top-[31px] cursor-pointer ${resetbtn? "rotate-180":"rotate-0"}`} width={25} src="/reset.png"/>
                            </button>
                        </div>
                        
                        <input onChange={(e) => setPrincipal(e.target.value)} value={principal} placeholder="Enter Principal Amount(₹):" className=" border border-white w-[500px] mt-10 ml-11 p-2 rounded-2xl"></input>

                        <input onChange={(e) => setRate(e.target.value)} value={rate} placeholder="Enter Interest Rate(p.a.):" className=" border border-white w-[500px] mt-10 ml-11 p-2 rounded-2xl"></input>

                        <input onChange={(e) => setYears(e.target.value)} value={years} placeholder="Enter Tenure(years):" className=" border border-white w-[500px] mt-10 ml-11 p-2 rounded-2xl"></input>

                        <button onClick={calculate} className="cursor-pointer border-2 border-white ml-11 mt-5 w-[500px] bg-[#1B1B1B] btn2 font-bold rounded-2xl p-2 justify-center items-center " >Get Monthly EMI</button>

                        {visible && (
                            <div className="bg-[#1B1B1B] border-2 border-white rounded-2xl w-[500px] m-auto mt-10 p-5">
                                <div className="text-center font-bold text-2xl">EMI Details</div>
                                <div className="text-center text-emerald-400 font-bold mt-3 text-xl">
                                    Monthly EMI: ₹{emi}
                                </div>
                                <div className="text-center mt-2 text-[#ef4444]">
                                    Total Interest: ₹{totalInterest}
                                </div>
                                <div className="text-center mt-2 text-white">
                                    Total Payment: ₹{totalPayment}
                                </div>
                            </div>
                        )}

                        {visible && (
                            <div className="mt-10 flex justify-center items-center">
                                <div className="w-[400px]">
                                    <Pie data={chartData} />
                                    <div className="text-center mt-3 text-sm text-gray-400">Principal vs Interest</div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>

    
    
    
    
    
    
    
    
    
    
    
    
    