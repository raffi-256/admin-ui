
import React from "react";

function Card(props) {
  const { title, desc, link } = props;

  return (
    <>
      <div className="h-full flex flex-col">
        <div className="flex justify-between items-center">
          <div className="text-2xl">{title}</div>
          {link && <div>View All</div>}
        </div>

        <div className="flex-1 bg-white rounded-lg px-6 py-4">
          {desc}
        </div>
      </div>
    </>
  );
}

export default Card;
