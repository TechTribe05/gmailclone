import React, { useState } from "react";

const ComposeEmail = () => {
  const [to, setTo] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

const handleSend = (e) => {
  e.preventDefault();

  const newEmail = {
    id: Date.now(),
    to,
    subject,
    message,
    sender: "me@example.com", // 👈 required so it can be searched
    folder: "sent",            // 👈 required so Sent.jsx can find it
    starred: false,
    timestamp: new Date().toISOString(),
  };

  // ✅ Save to "emails" not "sent"
  const existingEmails = JSON.parse(localStorage.getItem("emails")) || [];
  existingEmails.push(newEmail);
  localStorage.setItem("emails", JSON.stringify(existingEmails));

  alert("Email sent!");
  setTo("");
  setSubject("");
  setMessage("");
};


  const handleSaveDraft = () => {
   const draftEmail = {
  id: Date.now(),
  to,
  subject,
  message,
  folder: "draft", // ✅ required
   sender: "me@example.com",
  starred: false,
  timestamp: new Date().toISOString(),
};

const existingEmails = JSON.parse(localStorage.getItem("emails")) || [];
existingEmails.push(draftEmail);
localStorage.setItem("emails", JSON.stringify(existingEmails));


    alert("Draft saved!");
    setTo("");
    setSubject("");
    setMessage("");
  };

  return (
    <form onSubmit={handleSend} className="space-y-4 p-4">
      <input
        type="text"
        placeholder="To"
        value={to}
        onChange={(e) => setTo(e.target.value)}
        className="w-full border p-2"
      />
      <input
        type="text"
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        className="w-full border p-2"
      />
      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="w-full border p-2 h-40"
      />

      <div className="flex gap-2">
        <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
          Send
        </button>

        <button
          type="button"
          onClick={handleSaveDraft}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Save as Draft
        </button>
      </div>
    </form>
  );
};

export default ComposeEmail;
