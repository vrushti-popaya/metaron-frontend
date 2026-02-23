"use client";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import useGetProperty from "@/app/api/useGetProperty";
import ShowPhotos from "@/components/ShowPhotos";
import {Bath, BedSingle, Building, Calendar, MapPin, Share, TriangleRight} from "lucide-react";
import VirtualViewer from "@/components/VirtualViewer";


export default function ViewPropertyDetails() {
    const [activeTab, setActiveTab] = useState("Photos");
    const [open, setOpen] = useState(false);
    const params = useParams();
    const id = params.id as string;
    console.log("ID:", id);

    const Images = [
    "/property/property_3.jpg",
    "/property/property_1.png",
    "/property/property_3.jpg",
    "/property/property_1.png",
    "/property/property_3.jpg",
    "/property/property_3.jpg",
    "/property/property_1.png",
    "/property/property_1.png",
    ];

    const data = useGetProperty(id);
    console.log(data, "Property Data");

    const handleShare = async () => {
        if (navigator.share) {
        try {
            await navigator.share({
            title: data?.name || document.title,
            text: data?.description || 'Check out this content!',
            url: window.location.href,
            });
            console.log('Shared successfully!');
        } catch (error) {
            console.error('Error sharing:', error);
        }
        } else {
        // Fallback mechanism for unsupported browsers
        console.log('Web Share API not supported. Providing a fallback...');
        // Implement a fallback, e.g., copy to clipboard or custom share modal
        navigator.clipboard.writeText(window.location.href);
        alert('Link copied to clipboard!');
        }
    }

    return (
        <div className="w-full max-w-6xl mx-auto p-4">
        <div className="flex justify-between">
            <div>
                {activeTab === "Virtual Tour" && (
                <Link href="/viewer" target="_blank">
                <button className="border-3 border-gray-100 rounded-xl w-fit mt-6 relative z-10 px-6 py-3 text-sm font-medium cursor-pointer">View in Full Screen</button>
                </Link>
                )}
            </div>
            <div className="relative justify-center items-center flex w-fit border-3 border-gray-100 my-5 rounded-xl overflow-hidden">
                <div
                    className={`absolute top-0 left-0 h-full w-1/2 bg-gray-100 rounded-xl transition-all duration-200 ease-in-out ${
                    activeTab === "Virtual Tour" ? "translate-x-full" : ""
                    }`}/>

                    <button
                        onClick={() => setActiveTab("Photos")}
                        className={`relative z-10 px-6 py-3 text-sm font-medium cursor-pointer transition-colors duration-300 ${
                        activeTab === "Photos" ? "text-black" : "text-black"
                        }`}
                    >
                        Photos
                    </button>

                    <button
                        onClick={() => setActiveTab("Virtual Tour")}
                        className={`relative z-10 px-6 py-3 text-sm font-medium cursor-pointer transition-colors duration-300 ${
                        activeTab === "Virtual Tour" ? "text-black" : "text-black"
                        }`}
                    >
                        Virtual Tour
                    </button>

                </div>
            </div>


        {activeTab === "Photos" && <ShowPhotos images={Images} />}
        {activeTab === "Virtual Tour" && <VirtualViewer />}
        
        <div className="mt-5">
            <div className="flex justify-between">

                <div className="bg-gray-100 rounded-xl w-fit px-5 py-1">
                    <h2 className="text-sm font-semibold">{data?.category} for {data?.propertyType}</h2>
                </div>

                <div className="flex gap-4">
                    
                    <div className="bg-gray-100 rounded-xl w-fit px-5 py-1 cursor-pointer" onClick={handleShare}>
                        <Share size={20} className="inline mr-2" />
                        <span className="text-sm font-semibold">Share</span>
                    </div>
                </div>

            </div>
            <div className="flex justify-between mt-3">
                <div className="mt-4">
                    <h1 className="text-5xl font-bold">{data?.name}</h1>
                    <p className="flex gap-1 text-xl text-gray-600 mt-2 ml-2 font-serif">
                        <MapPin className="inline" size={20} /> 
                        {data?.address}
                    </p>
                </div>

                <div className="px-3 py-1 mt-5">
                    <h1 className="text-4xl font-bold"> ₩ {data?.price}</h1>
                    <p className="tracking-wide uppercase text-sm text-right font-semibold text-gray-600">Listing price</p>
                </div>
            </div>
            <div className="flex gap-13">
            <div className="flex items-center gap-4 rounded-sm bg-gray-100 px-3 py-2 w-[230px] mt-7">

                <div className="bg-white p-1 rounded-lg shadow-sm">
                    <BedSingle size={24} className="text-gray-600" />
                </div>

                <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    Bedroom
                    </p>
                    <p className="text-base font-bold text-gray-800">
                    {data?.features?.Bedrooms} Rooms
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-4 rounded-sm bg-gray-100 px-3 py-2 w-[230px] mt-7">

                <div className="bg-white p-1 rounded-lg shadow-sm">
                    <Bath size={24} className="text-gray-600" />
                </div>

                <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    Bathroom
                    </p>
                    <p className="text-base font-bold text-gray-800">
                    {data?.features?.Bathroom} Bath
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-4 rounded-sm bg-gray-100 px-3 py-2 w-[230px] mt-7">

                <div className="bg-white p-1 rounded-lg shadow-sm">
                    <TriangleRight size={24} className="text-gray-600" />
                </div>

                <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    Area
                    </p>
                    <p className="text-base font-bold text-gray-800">
                    {data?.size} sq.m
                    </p>
                </div>
            </div>

            <div className="flex items-center gap-4 rounded-sm bg-gray-100 px-3 py-2 w-[230px] mt-7">

                <div className="bg-white p-1 rounded-lg shadow-sm">
                    <Calendar size={24} className="text-gray-600" />
                </div>

                <div>
                    <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">
                    Available
                    </p>
                    <p className="text-base font-bold text-gray-800">
                    {data?.availabilityDate.split("T")[0]}
                    </p>
                </div>
            </div>


            </div>
            <div className="flex justify-between">
            <div className="max-w-[700px]  mt-10">
                <h2 className="text-2xl font-bold mb-4">Property Overview</h2>
                <p className="text-gray-700 text-lg leading-relaxed font-serif text-gray-600">
                {data?.description}
                <br />Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
            </div>
            <div className="mt-10 bg-gray-50 rounded-sm w-[350px] px-5 py-3">
                <h2 className="text-xl font-bold mb-4">Configuration</h2>
                <ul className="list-disc pl-5 font-serif text-gray-600 space-y-2">
                    <li>{data?.features.Bedrooms} Spacious Bedrooms</li>
                    <li>{data?.features.Bathroom} Modern Bathrooms</li>
                    <li>{data?.features.LivingRooms} Elegant Living Room</li>
                    <li>{data?.features.Kitchen} Fully Equipped Kitchen</li>
                    <li>{data?.features.Balcony} Private Balcony</li>
                </ul>
            </div>
            </div>
            <div className="mt-10">
                <h2 className="text-2xl font-bold mb-4">Premium Amenities</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {data?.amenities?.map((amenity: any, index: number) => (
                    <div
                        key={index}
                        className="bg-white rounded-2xl shadow-sm hover:shadow-md transition-all duration-300 p-6"
                        >

                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gray-100 mb-4">
                        <Building className="w-6 h-6 text-gray-700" />
                        </div>

                        <h3 className="text-lg font-semibold text-gray-900">
                        {amenity.title || amenity}
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                        {amenity.description || "Premium facility for comfortable living"}
                        </p>
                    </div>
                    ))}
                </div>

            </div>

            <div className="mt-10 mb-10">
                <h2 className="text-2xl font-bold mb-4">Explore Neighbourhood</h2>
                <div className="rounded-2xl overflow-hidden shadow-sm border border-gray-200 w-full">
                    <iframe
                    src={`https://www.google.com/maps?q=${encodeURIComponent(
                    data?.address
                    )}&output=embed`}
                    width="100%"
                    height="300"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="w-full"
                    ></iframe>
                </div>
            </div>
        </div>
    </div>
    );
}