import logo from './logo.svg';
//import './App.css';
import { HashRouter as Router, Routes, Route } from "react-router-dom";
import Popup from "./Popup";
import HelloWorld from "./HelloWorld";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Popup />} />
        <Route path="/hello" element={<HelloWorld />} />
      </Routes>
    </Router>
  );
}

export default App;
