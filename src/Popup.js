/* global chrome */
import React from "react";

function Popup() {
  const openHelloWorld = () => {
    chrome.tabs.create({ url: chrome.runtime.getURL("index.html#/hello") });
  };

  return (
    <div style={{ padding: "10px", textAlign: "center" }}>
      <h3>React Extension</h3>
      <button onClick={openHelloWorld}>Activate Extension</button>
    </div>
  );
}

export default Popup;
