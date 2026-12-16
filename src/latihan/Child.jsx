
import React from "react";
import GrandChild from "./GrandChild";

function Child(props) {
  return (
    <div className="p-10 bg-blue-200">
      Child

      <GrandChild
        count={props.count}
        setCount={props.setCount}
      />
    </div>
  );
}

export default Child;
