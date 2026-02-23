"use client";
import useGetListing from "../api/useGetListing";
import React, { useState } from "react";
import GlareHover from "@/components/GlareHover";
import Link from "next/link";

export default function Listing() {
  const [selectedOption, setSelectedOption] = useState("Features");
  const [isOpen, setIsOpen] = useState(false);

    const sortOptions = [
    "Features",
    "Best Selling",
    "Alphabetically, A-Z",
    "Alphabetically, Z-A",
    "Price, Low to High",
    "Price, High to Low",
    "Date, New to Old",
    "Date, Old to New",
  ];

  const toggleDropdown = () => setIsOpen(!isOpen);
  const handleOptionClick = (option: string) => {
    setSelectedOption(option);
    setIsOpen(false);
  };

  const data = useGetListing();
  console.log(data);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans">
      <main className="flex min-h-screen w-full max-w-full flex-col items-center justify-between px-16 bg-white sm:items-start pb-5">
        <div className="flex justify-between w-6xl ml-27">
          <div className="relative flex gap-2 px-4 py-2 my-10 text-black">
            <p className="mt-2">Sort by:</p>
            <button
            onClick={toggleDropdown}
            className="flex items-center justify-between rounded-sm cursor-pointer border-2 border-gray-200 px-4 py-2 text-md font-normal text-gray-700 w-[170px]"
            >
            <span className="text-black">{selectedOption}</span>
            <svg
              className={`h-5 w-5 text-gray-500 transition ${
                isOpen ? "rotate-180" : ""
              }`}
              viewBox="0 0 20 20"
              fill="none"
            >
              <path
                d="M6 8l4 4 4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
            </button>
            {isOpen && (
              <div className="absolute left-0 top-full z-30 mt-2 w-64 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl">
                {sortOptions.map((option) => (
                  <button
                    key={option}
                    onClick={() => handleOptionClick(option)}
                    className={`block w-full px-4 py-2 text-left text-sm ${
                      selectedOption === option
                        ? "bg-gray-50 text-black"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="w-full max-w-2xl h-[55px] flex justify-between items-center bg-white border border-gray-300 rounded-full px-4 py-2 mt-9 shadow-sm text-black">
            <input
              type="text"
              placeholder="Search properties, location..."
              className="flex-1 outline-none text-sm text-black"
            />

            <button
              className="bg-black text-white px-4 py-2 rounded-full text-sm hover:bg-gray-800 transition"
            >
              Search
            </button>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 mx-auto">
        {data?.map((list: any) => (
          <Link
            key={list._id}
            href={`/details/${list._id}`}
            className="relative z-50 pointer-events-auto bg-white w-[360px] h-[370px] rounded-xs shadow-md overflow-hidden hover:shadow-xl transition duration-300"
          >
            <GlareHover
              className="block w-full h-full p-0 m-0"
              glareColor="#333333"
              glareOpacity={0.3}
              glareAngle={-30}
              glareSize={300}
              transitionDuration={1600}
              playOnce={true}
            >
            <div className="group relative h-50  w-full bg-gray-200">
            <img
              src="/property/property_1.png"
              alt={list.name}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-900 opacity-100 group-hover:opacity-0 z-0"
            />

            {/* Hover Image */}
            <img
              src="/property/property_2.jpg"
              alt={list.name}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-900 opacity-0 group-hover:opacity-100 z-0"
            />
            </div>
            <div className="px-4">
              <div className="flex justify-between mt-4">
                <div>
                <h2 className="text-lg font-semibold text-gray-800 truncate w-44">
                  {list.name}
                </h2>

                </div>
                  <p className="text-xl font-extrabold text-gray-900">
                  ₩ {list.price}
                </p>

              </div>

              <div className="py-4">
                <div className="flex justify-between">
                <p className="text-sm text-gray-600">
                  Carpet: {list.size} sq.ft
                </p>

                <p className="text-sm text-gray-600">
                  Type: {list.category}
                </p>                
                </div>
                <div className="bg-gray-200 flex justify-center w-full text-sm mt-5 text-black py-2 rounded-md">
                    View Details
                  

                </div>
                
              </div>
            </div>
            </GlareHover>
          </Link>
        ))}
      </div>

      </main>
    </div>
  );
}