import "./App.css";
import Navbar from "./Components/Navbar";
import Welcome from "./Components/Welcome";
import Donation from "./Components/Donation"
import Learningsection from "./Components/Learningsection";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="page-container">
        <Welcome />
        <Donation />
    <Learningsection/>
       
      </main>
      
    </div>
  );
}
