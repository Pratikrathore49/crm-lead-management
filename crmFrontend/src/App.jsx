
import './App.css'
import { BrowserRouter, Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Persons from "./pages/Persons";
import Leads from "./pages/Leads";

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/persons" element={<Persons />} />
        <Route path="/leads" element={<Leads />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
