import { useState } from "react";
import Input from "./components/Input";
import Output from "./components/Output";
import "./App.css";
import Button from "./components/Button";

function App() {
  return (
    <>
      <div className="w-120 h-100 bg-gray-700 mx-120 my-40 rounded-2xl ">
        <Input />
        <Output />
        <Button />
      </div>
    </>
  );
}

export default App;
