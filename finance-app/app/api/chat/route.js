export async function POST(req) {
    try {
        const { message } = await req.json()

        const response = await fetch(
            "https://openrouter.ai/api/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Authorization": `Bearer ${process.env.OPENROUTER_API_CHATBOT_KEY}`,
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    model: "mistralai/mistral-7b-instruct",
                    messages: [
                        {
                            role: "system",
                            content: "You are a friendly voice assistant. Reply in the same language and style the user speaks (English or Hinglish). Keep responses short and conversational."
                        },
                        {
                            role: "user",
                            content: message
                        }
                    ]
                })
            }
        )
        const data = await response.json()
        return Response.json({
            reply: data.choices[0].message.content
        })
    } catch (err) {
        alert("AI is not responding. We're really sorry for the inconvenience")
        return Response.json(
            { error: "Some error occured" },
            { status: 500 }
        )
    }
}