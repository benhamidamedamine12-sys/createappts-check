import React from "react";
import Greeting from "./components/Greeting/Greeting";
import Counter from "./components/Counter/Counter";
import "./App.css";

function App() {
  return (
    <div className="container">
      <Greeting name="Amine" />
      <Counter />
    </div>
  );
}

export default App;
