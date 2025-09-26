import React from "react";
import Home from "./components/Home";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Details from "./components/Details";
import Create from "./components/Create";
import Edit from "./components/Edit";

const App = () => {
  const {search,pathname}=useLocation();
  return (
    <div  className="bg-yellow-50 h-screen w-screen">
      {(pathname != "/" || search.length > 0) && (<Link to="/"  className="text-red-300 absolute left-[17%] top-[1.2%] font-semibold" >Home</Link>)}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/create" element={<Create />} />
        <Route path="/Details/:id" element={<Details />} />
        <Route path="/edit/:id" element={<Edit />} />
      </Routes>
    </div>
  );
};

export default App;
