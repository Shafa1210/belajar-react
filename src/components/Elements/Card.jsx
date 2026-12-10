import React from "react";

function Card(props) {
  const { title, link = false, desc } = props;

  return (
    <div className="flex flex-col flex-1 h-full">
      <div className="flex justify-between items-center text-gray-02 mb-2">
        <div className="text-lg">{title}</div>
        {link && <div className="text-xs">View All</div>}
      </div>
      <div className="bg-white rounded-lg px-6 py-5 shadow-xl flex-1">
        {desc}
      </div>
    </div>
  );
}

export default Card;