"use client";

import { X, Image as ImageIcon, MapPin } from "lucide-react";

interface GalleryModalProps {
  open: boolean;
  onClose: () => void;
  images: string[];
}

export default function GalleryModal({
  open,
  onClose,
  images,
}: GalleryModalProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/30 flex items-center justify-center">

      <div className="bg-white w-[75%] h-[90%] rounded-2xl shadow-xl relative flex flex-col overflow-hidden">
        
        <div className="flex items-center justify-between px-6 py-4 border-b">
          <div className="flex items-center gap-6">
            
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg font-medium">
              <ImageIcon className="w-4 h-4" />
              All Photos ({images.length})
            </div>

          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full hover:bg-gray-100 transition"
          >
            <X />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid md:grid-cols-2 gap-6">
            {images.map((img, index) => (
              <div key={index} className="rounded-sm overflow-hidden">
                <img
                  src={img}
                  alt=""
                  className="w-full h-[300px] object-cover rounded-sm"
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
