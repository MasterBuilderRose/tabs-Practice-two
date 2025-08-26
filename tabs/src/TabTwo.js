import React, { useState } from "react";

const TabOne = () => {
  const [activeTab, setActiveTab] = useState("home");

  const tabs = ["home", "profile", "settings"];

  const contentMap = {
    home: <div>Welcome to the Home section!</div>,
    profile: <div>This is your Profile section.</div>,
    settings: <div>Adjust your Settings here.</div>,
  };

  return (
    <div>
      {/* Tab buttons */}
      <div>
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            disabled={activeTab === tab} // disable active tab
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div>{contentMap[activeTab]}</div>
    </div>
  );
};

export default TabOne;
