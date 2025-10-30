import "./Learning.css";
import { Code2, ListChecks, Calendar, Languages, Award } from "lucide-react";

const Learning: React.FC = () => {
  console.log("✅ Learning component rendered successfully");

  return (
    <section className="learning">
      <h2 className="learning-title">Recommended curriculum (still in beta):</h2>

      {/* Full Stack Curriculum */}
      <div className="learning-box">
        <Code2 className="learning-icon" />
        <span>Certified Full Stack Developer Curriculum</span>
      </div>

      {/* Coding Challenge */}
      <h3 className="learning-subtitle">Try the coding challenge of the day:</h3>
      <div className="learning-box">
        <ListChecks className="learning-icon" />
        <a href="#" className="learning-link">Go to Today&apos;s Challenge</a>
      </div>
      <div className="learning-box">
        <Calendar className="learning-icon" />
        <a href="#" className="learning-link">Go to Daily Coding Challenge Archive</a>
      </div>

      {/* English */}
      <h3 className="learning-subtitle">Learn English for Developers:</h3>
      <div className="learning-box">
        <Languages className="learning-icon" />
        <a href="#" className="learning-link">A2 English for Developers (Beta) Certification</a>
      </div>
      <div className="learning-box">
        <Languages className="learning-icon" />
        <a href="#" className="learning-link">B1 English for Developers (Beta) Certification</a>
      </div>

      {/* Interview Prep */}
      <h3 className="learning-subtitle">
        Prepare for the developer interview job search:
      </h3>
      <div className="learning-box">
        <Code2 className="learning-icon" />
        <a href="#" className="learning-link">The Odin Project - freeCodeCamp Remix</a>
      </div>
      <div className="learning-box">
        <ListChecks className="learning-icon" />
        <a href="#" className="learning-link">Coding Interview Prep</a>
      </div>
      <div className="learning-box">
        <Code2 className="learning-icon" />
        <a href="#" className="learning-link">Project Euler</a>
      </div>
      <div className="learning-box">
        <Code2 className="learning-icon" />
        <a href="#" className="learning-link">Rosetta Code</a>
      </div>

      {/* Certifications */}
      <h3 className="learning-subtitle">Professional certifications:</h3>
      <div className="learning-box">
        <Award className="learning-icon" />
        <a href="#" className="learning-link">Free Foundational C# with Microsoft Certification</a>
      </div>

      <p className="learning-note">
        Looking for older coursework?{" "}
        <a href="#">Check out our archive page.</a>
      </p>
    </section>
  );
};

export default Learning;
