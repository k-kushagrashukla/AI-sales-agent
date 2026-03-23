'use client';
import { useState } from 'react';
import Navbar from '../../components/Navbar';

export default function Dashboard() {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');

  const sendMessage = async () => {
    const res = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message })
    });
    const data = await res.json();
    setResponse(data.reply);
  };

  return (
    <div>
      <Navbar />
      <div className="p-10 max-w-xl mx-auto">
        <h2 className="text-2xl font-bold mb-4">Lead Chat</h2>
        <input
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="border p-2 w-full"
          placeholder="Ask something..."
        />
        <button onClick={sendMessage} className="mt-4 bg-blue-500 text-white px-4 py-2 rounded">Send</button>

        {response && (
          <div className="mt-4 p-4 border">
            <strong>AI:</strong> {response}
          </div>
        )}
      </div>
    </div>
  );
}