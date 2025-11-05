import "./App.css";
import Navbar from "./Components/Navbar";
import Welcome from "./Components/Welcome";
import Donation from "./Components/Donation";
import Learningsection from "./Components/Learningsection";
import Footer from "./Components/Footer";

export default function App() {
  return (
    <div className="app-shell">
      <Navbar />

      {/* Main content inside page-container */}
      <main className="page-container">
        <Welcome />
        <Donation />
        <Learningsection />
      </main>

      {/* Footer OUTSIDE page-container */}
      <Footer />
    </div>
  );
}
