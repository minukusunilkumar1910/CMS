import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing";
import BranchView from "./pages/BranchView";
import Login from "./pages/Login";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/branch/:branchName" element={<BranchView />} />
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
}

export default App;