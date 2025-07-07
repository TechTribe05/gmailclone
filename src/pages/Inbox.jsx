import { useEffect, useState } from "react";
import EmailList from "../components/EmailList";


const Inbox = () => {
  const [emails, setEmails] = useState([]);

  useEffect(() => {
    loadEmails();
  }, []);

  const loadEmails = () => {
    const storedEmails = JSON.parse(localStorage.getItem("emails")) || [];
    const inboxEmails = storedEmails
      .filter((email) => email.folder === "inbox")
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    setEmails(inboxEmails);
  };

  const handleDelete = (id) => {
    const allEmails = JSON.parse(localStorage.getItem("emails")) || [];

    const updatedEmails = allEmails.map((email) => {
      if (email.id === id) {
        return { ...email, folder: "trash" };
      }
      return email;
    });

    localStorage.setItem("emails", JSON.stringify(updatedEmails));
    loadEmails();
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Inbox Emails</h1>
      <EmailList emails={emails} onDelete={handleDelete} />
    </div>
  );
};

export default Inbox;
