import React from "react";

const Button = ({ convert }) => {
  return (
    <div className="flex justify-center items-center" >
      <button className="bg-blue-500 text-white rounded-2xl p-3 my-2 w-40 cursor-pointer" onClick={convert}>
        Convert
      </button>
    </div>
  );
};

export default Button;
