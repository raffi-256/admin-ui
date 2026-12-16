
import React from "react";

function GreatGrandChild(props) {
  return (
    <div className="p-10 bg-amber-200">
      GreatGrandChild, count : {props.count}

      <button
        className="ms-2 p-2 bg-gray-300 rounded-md border"
        onClick={() => props.setCount(props.count + 1)}
      >
        Tambah
      </button>
    </div>
  );
}

export default GreatGrandChild;
