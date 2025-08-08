// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Inbox from "./pages/Inbox";
import Sent from "./pages/Sent";
import Draft from "./pages/Draft";
import Trash from "./pages/Trash";
import ComposeForm from "./components/ComposeForm";
import Nav from "./components/nav/Nav";
// import Footer from "./components/footer"

function App() {
  return (
    <BrowserRouter>
      <div className="flex flex-col min-h-screen overflow-hidden">
        <Nav /> {/*  Always visible at the top */}

        <div className="flex flex-1">
          <Sidebar />
          <div className="flex-1 p-4">
            <Routes>
              <Route path="/" element={<Inbox />} />
              <Route path="/sent" element={<Sent />} />
              <Route path="/draft" element={<Draft />} />
              <Route path="/trash" element={<Trash />} />
              <Route path="/compose" element={<ComposeForm />} />
            </Routes>
          </div>
        </div>
        {/* <Footer /> */}
      </div>
    </BrowserRouter>
  );
}
export default App;