import { useEffect, useState } from "react";
import EmailList from "../components/EmailList";


const Draft = () => {
  const [emails, setEmails] = useState([]);

  useEffect(() => {
    loadEmails();
  }, []);

  const loadEmails = () => {
    const storedEmails = JSON.parse(localStorage.getItem("emails")) || [];
    const draftEmails = storedEmails
      .filter((email) => email.folder === "draft")
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    setEmails(draftEmails);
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
      <h1 className="text-xl font-bold mb-4">Draft Emails</h1>
      <EmailList emails={emails} onDelete={handleDelete} />
    </div>
  );
};

export default Draft;
