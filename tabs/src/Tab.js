import React, { useState } from "react";

const Tab = () => {
  const [activeTab, setActiveTab] = useState("home");

  const tabs = [
    { id: "home", label: "Home" },
    { id: "profile", label: "Profile" },
    { id: "settings", label: "Settings" },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "home":
        return <div>Welcome to the Home section!</div>;
      case "profile":
        return <div>This is your Profile section.</div>;
      case "settings":
        return <div>Adjust your Settings here.</div>;
      default:
        return null;
    }
  };

  return (
    <div style={{ width: "400px", margin: "0 auto", fontFamily: "Arial" }}>
      <div style={{ display: "flex", borderBottom: "2px solid #ccc" }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              flex: 1,
              padding: "10px",
              cursor: "pointer",
              backgroundColor: activeTab === tab.id ? "#f0f0f0" : "white",
              border: "none",
              borderBottom:
                activeTab === tab.id
                  ? "2px solid blue"
                  : "2px solid transparent",
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div style={{ padding: "20px", border: "1px solid #ccc" }}>
        {renderContent()}
      </div>
    </div>
  );
};

export default Tab;
