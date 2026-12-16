
import React, { useState } from "react";
import Child from "./Child";

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div className="p-10 bg-gray-200 text-2xl">
      Parent, count : {count}

      <Child count={count} setCount={setCount} />
    </div>
  );
}

export default Parent;
