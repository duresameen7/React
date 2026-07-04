import React from "react";

const Sidebar = () => {
  return (
    <div className="col-span-1 border-r h-full">
      <ul className="flex flex-col gap-3 justify-center text-4xl py-3">
        <li className="border px-5 py-3 rounded-2xl cursor-pointer">line 1</li>
        <li className="border px-5 py-3 rounded-2xl cursor-pointer">line 2</li>
        <li className="border px-5 py-3 rounded-2xl cursor-pointer">line 3</li>
        <li className="border px-5 py-3 rounded-2xl cursor-pointer">line 4</li>
        <li className="border px-5 py-3 rounded-2xl cursor-pointer">line 5</li>
        <li className="border px-5 py-3 rounded-2xl cursor-pointer">line 6</li>
      </ul>
    </div>
  );
};

export default Sidebar;
