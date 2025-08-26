import React, {useState} from "react";

function TabSeven() {
  const [activeTab, setActiveTab] = useState("home");
  const tabs = ["home","profile","settings"];
  const contentMap = {
    home: <div>Welcome to the Home section!</div>,
    profile: <div>This is your Profile section.</div>,
    settings: <div>Adjust your Settings here</div>,
  };
  return (
    <div>
      <div>
        {tabs.map((tab) => (
          <button
          disabled={activeTab === tab}
          onClick={() => setActiveTab(tab)}
          key={tab}
          
          
          >{tab.charAt(0).toUpperCase() + tab.slice(1)}</button>
        ))}
      </div>
      {contentMap[activeTab]}
    </div>
  );
}

export default TabSeven;
