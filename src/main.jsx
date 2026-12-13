import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./styles.css";

// Old links used hash routes (#/projects, #/blog...). Send them to the matching section.
const legacy = { "#/work": "#work", "#/projects": "#built", "#/products": "#built", "#/academia": "#path", "#/blog": "#path", "#/contact": "#contact", "#/": "" };
if (window.location.hash in legacy) {
  history.replaceState(null, "", window.location.pathname + legacy[window.location.hash]);
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

setTimeout(() => {
  const id = window.location.hash.slice(1);
  const target = id && document.getElementById(id);
  if (target) target.scrollIntoView();
}, 60);
