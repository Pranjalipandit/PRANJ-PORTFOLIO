import React, { useState } from "react";
import Header from "./components/Header";
import Navigation from "./components/Navigation";
import TabContent from "./components/TabContent";
import "./App.css";

const App = () => {
  const [activeTab, setActiveTab] = useState("intro");

  return (
    <div className="App">
      {/* Header Section */}
      <Header />

      {/* Navigation Tabs */}
      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Tab Contents */}
      <div className="content">
        <TabContent id="intro" activeTab={activeTab}>
          <p>Hello! I'm <strong>Pranjali Pandit</strong> and I'm passionate about Technology and Coding.</p>
          <p><strong>Address:</strong> India, Maharashtra, Pune, Akurdi-411033</p>
          <p><strong>Email:</strong> pranjali.pandit23@pcu.edu.in</p>
          <p><strong>Contact:</strong> +91 1234567890</p>
        </TabContent>

        <TabContent id="about" activeTab={activeTab}>
          <p>I am a B.Tech student at PCET’s Pimpri Chinchwad University, always eager to explore new technologies and grow my skills.</p>
        </TabContent>

        <TabContent id="hobbies" activeTab={activeTab}>
          <ul>
            <li>Reading</li>
            <li>Coding</li>
            <li>Singing</li>
            <li>Dancing</li>
          </ul>
        </TabContent>

        <TabContent id="certifications" activeTab={activeTab}>
          <h3>Certifications</h3>
          <p><strong>Issued by:</strong> REDHAT</p>
          <img src="image/photo4.jpg" alt="Certification 1" />
        </TabContent>

        <TabContent id="projects" activeTab={activeTab}>
          <h3>Project 1: Path Follower Car</h3>
          <img src="image/LineFollower.jpg" alt="Project 1" />
        </TabContent>

        <TabContent id="awards" activeTab={activeTab}>
          <h3>Best Coordinator - German Fest</h3>
          <img src="image/photo3.jpg" alt="Award 1" />
        </TabContent>
      </div>
    </div>
  );
};

export default App;
