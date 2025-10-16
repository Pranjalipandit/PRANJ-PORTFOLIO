import React from "react";

const tabs = ["intro", "about", "hobbies", "certifications", "projects", "awards"];
const labels = ["Introduction", "About", "Hobbies", "Certifications", "Projects", "Awards"];

const Navigation = ({ activeTab, setActiveTab }) => {
  return (
    <div className="tab-nav">
      {tabs.map((tab, i) => (
        <button
          key={tab}
          className={`tab-link ${activeTab === tab ? "active" : ""}`}
          onClick={() => setActiveTab(tab)}
        >
          {labels[i]}
        </button>
      ))}
    </div>
  );
};

export default Navigation;
