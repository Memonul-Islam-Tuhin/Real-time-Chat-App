import { useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { GoogleGenAI } from "@google/genai";

import MessageInput from "./MessageInput";
import Message from "./Message";

const ai = new GoogleGenAI({
  apiKey: import.meta.env.VITE_GEMINI_API_KEY,
});

const Chat = () => {
  const [messages, setMessages] = useState([]);

  const handleMessage = async (text) => {
    const newMessage = {
      id: uuidv4(),
      text,
      sender: "user",
    };

    setMessages((prev) => [...prev, newMessage]);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: text,
      });

      const botReply = {
        id: uuidv4(),
        text: response.text,
        sender: "bot",
      };

      setMessages((prev) => [...prev, botReply]);
    } catch (error) {
      console.log(error);

      const errorMessage = {
        id: uuidv4(),
        text: error.message,
        sender: "bot",
      };

      setMessages((prev) => [...prev, errorMessage]);
    }
  };

  return (
    <div className="chatContainer">
      <h1>Real-time Chat App</h1>

      <div className="chatBox">
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
      </div>

      <MessageInput onMessage={handleMessage} />
    </div>
  );
};

export default Chat;
