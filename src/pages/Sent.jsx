import { useEffect, useState } from "react";
import EmailList from "../components/EmailList";

const Sent = () => {
  const [emails, setEmails] = useState([]);

  useEffect(() => {
    loadEmails();
  }, []);

  const loadEmails = () => {
    const storedEmails = JSON.parse(localStorage.getItem("emails")) || [];
    const sentEmails = storedEmails
      .filter(email => email.folder === "sent")
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    setEmails(sentEmails);
  };

  const handleDelete = (id) => {
    const allEmails = JSON.parse(localStorage.getItem("emails")) || [];

    // Move the email to trash
    const updatedEmails = allEmails.map((email) => {
      if (email.id === id) {
        return { ...email, folder: "trash" };
      }
      return email;
    });

    localStorage.setItem("emails", JSON.stringify(updatedEmails));
    loadEmails(); // Reload after delete
  };

  return (
    <div>
      <h1 className="text-xl font-bold mb-4">Sent Emails</h1>
      <EmailList emails={emails} onDelete={handleDelete} />
    </div>
  );
};

export default Sent;
