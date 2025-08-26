import React, { useState } from "react";

function TabOne() {
  const [activeTab, setActiveTab] = useState("home");

  const tabs = ["home","profile","settings"];

  
const contentMap = {
  home: <div>Welcome to the Home section!</div>,
  profile: <div>This is your Profile section.</div>,  
  settings: <div>Adjust your Settings here.</div>,
  }


  return (
    <div>
      <div>
        {tabs.map((tab) => (
          <button
            onClick={() => setActiveTab(tab)}
            disabled={activeTab === tab }
            key={tab}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </button>
        ))}
      </div>

      <div>
        {contentMap[activeTab]}
      </div>
    </div>
  );
}

export default TabOne;
