import { useState } from "react";
import { MdDelete } from "react-icons/md";


const EmailList = ({ emails, onDelete }) => {
  const [search, setSearch] = useState("");

  const filtered = emails.filter(
    (e) =>
      (e.sender || "").toLowerCase().includes(search.toLowerCase()) ||
      (e.subject || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <input
        type="text"
        placeholder="Search emails"
        className="border p-2 mb-4 w-full"
        onChange={(e) => setSearch(e.target.value)}
      />
      <ul className="space-y-2">
        {filtered.map((email) => (
          <li key={email.id} className="border p-3 rounded shadow">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-bold">{email.subject}</p>
                <p className="text-sm text-gray-500">{email.sender}</p>
              </div>

              <div className="flex gap-2 items-center">
                <button className="text-yellow-500">
                  {email.starred ? "⭐" : "☆"}
                </button>

                {onDelete && (
                  <button
                    className="text-red-500 font-bold"
                    onClick={() => onDelete(email.id)}
                    title="Delete"
                  >
                    <MdDelete />
                  </button>
                )}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default EmailList;
