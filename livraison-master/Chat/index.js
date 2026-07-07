import OpenAI from "openai";

// Initialize the OpenAI client with your API key
const client = new OpenAI({
  apiKey: "",	
 // Replace with your actual OpenAI API key
});

// Note: The correct method is 'chat.completions.create', not 'responses.create'
const response = await client.chat.completions.create({
  model: "gpt-3.5-turbo", // Currently "gpt-4" or "gpt-3.5-turbo" are available
  messages: [
    {
      role: "user",
      content: "give me a list of 10 random numbers",
    },
  ],
});

console.log(response.choices[0].message.content);