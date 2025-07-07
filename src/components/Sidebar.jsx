import { Link } from "react-router-dom";
// import {FaInbox, FaSent, FaDraft, FaTrash, Facompse} from 'react-icons/fa'
import { CiMail, CiPaperplane, CiTrash  } from "react-icons/ci";
import { MdOutlineDrafts } from "react-icons/md";
import { FaPencilAlt } from "react-icons/fa";



const Sidebar = () => {
  return (
    <aside className="w-48 bg-gray-100 p-4 space-y-4">
      <Link to="/" className="block hover:text-blue-600 flex gap-1 items-center"><CiMail />Inbox</Link>
      <Link to="/sent" className="block hover:text-blue-600 flex gap-1 items-center"><CiPaperplane />Sent</Link>
      <Link to="/draft" className="block hover:text-blue-600 flex gap-1 items-center"><MdOutlineDrafts />
Draft</Link>
      <Link to="/trash" className="block hover:text-blue-600 flex gap-1 items-center"><CiTrash />
 Trash</Link>
      <Link to="/compose" className="block bg-blue-500 text-white px-2 py-1 rounded flex gap-1 items-center"><FaPencilAlt />
Compose</Link>
    </aside>
  );
};

export default Sidebar;
