import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Button from "./components/Button";
import FinanceTracker from "./FinanceTracker";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Button />} />
        <Route path="/finance" element={<FinanceTracker />} />
      </Routes>
    </Router>
  );
}

export default App;
