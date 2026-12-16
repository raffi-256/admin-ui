
import React from "react";
import GreatGrandChild from "./GreatGrandChild";

function GrandChild(props) {
  return (
    <div className="p-10 bg-green-200">
      GrandChild

      <GreatGrandChild
        count={props.count}
        setCount={props.setCount}
      />
    </div>
  );
}

export default GrandChild;
