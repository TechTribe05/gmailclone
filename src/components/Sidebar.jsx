import React, { useState } from "react";
import { Link } from "react-router-dom";
import { CiMail, CiPaperplane, CiTrash } from "react-icons/ci";
import { MdOutlineDrafts, MdExpandMore, MdExpandLess } from "react-icons/md";
import { FaPencilAlt } from "react-icons/fa";
import { BiCategoryAlt } from "react-icons/bi";
import { RiSpam2Line } from "react-icons/ri";
import { MdLabelImportant } from "react-icons/md";

const Sidebar = () => {
  const [showMore, setShowMore] = useState(false);

  return (
    <aside className="w-48  bg-gray-100 p-4 flex flex-col gap-4">
      {/* ✅ Compose Button at the Top */}
      <Link
        to="/compose"
        className="bg-blue-500 text-white px-3 py-2 rounded-full flex items-center gap-2 shadow hover:bg-blue-600"><FaPencilAlt className="ml-4" />
        Compose
      </Link>

      {/* Mailbox Links */}
      <div className="flex flex-col gap-2">
        <Link to="/" className="flex items-center gap-2 hover:text-blue-600">
          <CiMail /> Inbox
        </Link>
        <Link to="/sent" className="flex items-center gap-2 hover:text-blue-600">
          <CiPaperplane /> Sent
        </Link>
        <Link to="/draft" className="flex items-center gap-2 hover:text-blue-600">
          <MdOutlineDrafts /> Draft
        </Link>
        <Link to="/trash" className="flex items-center gap-2 hover:text-blue-600">
          <CiTrash /> Trash
        </Link>
      </div>

      {/* More / Less Section */}
      <div>
        <button
          onClick={() => setShowMore(!showMore)}
          className="flex items-center gap-2 text-sm text-gray-600 hover:text-blue-600"
        >
          {showMore ? <MdExpandLess /> : <MdExpandMore />}
          {showMore ? "Less" : "More"}
        </button>

        {showMore && (
          <div className="ml-4 mt-2 flex flex-col gap-2 text-sm">
            <Link to="/important" className="flex items-center gap-2 hover:text-blue-600">
              <MdLabelImportant /> Important
            </Link>
            <Link to="/categories" className="flex items-center gap-2 hover:text-blue-600">
              <BiCategoryAlt /> Categories
            </Link>
            <Link to="/spam" className="flex items-center gap-2 hover:text-blue-600">
              <RiSpam2Line /> Spam
            </Link>
            <Link to="/labels" className="flex items-center gap-2 hover:text-blue-600">
              <MdLabelImportant /> Labels
            </Link>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
