import React, { useState } from "react";
import banner from "../assets/banner.png";
import { IoSearchOutline } from "react-icons/io5";

function Search() {
  const tags = [
    {
      id: 1,
      name: "All",
    },
    {
      id: 2,
      name: "Technology",
    },
    {
      id: 3,
      name: "Programming",
    },
    {
      id: 4,
      name: "UI/UX",
    },
    {
      id: 5,
      name: "Travel",
    },
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <div className="flex justify-center mt-8 flex-col px-[70] md:px-37.5">
      <img className="rounded-2xl" src={banner} alt="Banner" />
      <div className=" bg-white shadow-lg p-3 rounded-lg -mt-5 mx-[25%] flex items-center">
        <IoSearchOutline className="text-[20px] text-gray-400" />
        <input
          type="text"
          placeholder="Search for blog"
          className="outline-none ml-2"
        />
      </div>
      <div className="flex gap-10 justify-center mt-5">
        {tags.map((item, index) => (
          <ul
            key={item.id}
            onClick={() => setActiveIndex(index)}
            className={`${activeIndex === index ? "bg-red-500 text-white" :null} p-1 pb-2 rounded-sm md:4 md:rounded-full cursor-pointer md:px-4 hover:scale-110 hover:border border-red-500 transition-all duration-100 ease-in-out`}
          >
            <li>{item.name}</li>
          </ul>
        ))}
      </div>
    </div>
  );
}

export default Search;
