import React from "react";

const TabContent = ({ id, activeTab, children }) => (
  <div id={id} className={`tab-content ${activeTab === id ? "active" : ""}`}>
    {children}
  </div>
);

export default TabContent;
