
import { NextResponse } from "next/server";


export async function POST(req) {
  try {
    const body = await req.json();
    const { userData } = body;

    const totalexpense = userData.expenses.total;

    const savings = userData.income - (totalexpense + userData.emi);

    // Build AI message
    const message = `
    You are an expert financial advisor with years of experience in personal budgeting, wealth management, and savings strategy. Analyze the financial details I provide --
    including monthly income, EMI, and expenses(with sub-categories like groceries, entertainment, and monthlyRent).

    User's monthly income: ₹${userData.income}.
    Total expenses: ₹${userData.expenses.total}.
    Breakdown of expenses:
    - Groceries: ₹${userData.expenses.groceries}
    - Rent: ₹${userData.expenses.rent}
    - Entertainment: ₹${userData.expenses.entertainment}
    EMI: ₹${userData.emi}.
    Savings: ₹${savings}

    Give a detailed financial analysis with the following sections:

    1. "Overview: Summarize the financial situation based on the given details."
    2. "Expense Breakdown Analysis: Discuss how each expense category (groceries, entertainment, rent) affects the overall budget and what percentage they take from income."
  3. "EMI Impact: Explain how EMI affects monthly cash flow and suggest ways to manage or optimize debt."
    4."Savings & Investment Opportunities: Suggest realistic saving goals, investment ideas, or budgeting tips tailored to the income and expenses provided."
    5. "Professional Advice: Offer expert recommendations for improving financial health(e.g., cutting unnecessary expenses, increasing savings rate, or creating an emergency fund)."
    6."Motivational Financial Quotes: End the analysis with 2-3 short motivational quotes related to money, discipline, and consistency."

    Use a professional yet friendly tone, like a real human financial advisor would. If possible, calculate percentages and comparisons clearly and make your suggestions practical and actionable.

    
    Format the response as bullet points..
    `;

    // Send request to OpenRouter
    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
      },
      body: JSON.stringify({
        model: "mistralai/mixtral-8x7b-instruct", // free & powerful model
        messages: [
          { role: "system", content: "You are a smart AI financial advisor that gives precise insights." },
          { role: "user", content: message },
        ],
      }),
    });

    if (!response.ok) {
      const errText = await response.text();
      console.error("❌ OpenRouter response:", response.status, errText);
      throw new Error("Failed to fetch AI insights");
    }

    const data = await response.json();
    const aiMessage = data.choices?.[0]?.message?.content || "No insights available.";

    return NextResponse.json({ insights: aiMessage });
  } catch (error) {
    console.error("❌ Error in AI Insights route:", error);
    return NextResponse.json({ error: "Failed to fetch insights. Please try again later." }, { status: 500 });
  }
}
