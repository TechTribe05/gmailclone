import { useEffect, useState } from "react";
import EmailList from "../components/EmailList";

const Trash = () => {
  const [emails, setEmails] = useState([]);

useEffect(() => {
  const storedEmails = JSON.parse(localStorage.getItem("emails")) || [];
  const trashEmails = storedEmails
    .filter(email => email.folder === "trash")
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)); // 🆕
  setEmails(trashEmails);
}, []);


  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Trash Emails</h1>
      <EmailList emails={emails} />
    </div>
  );
};

export default Trash;
