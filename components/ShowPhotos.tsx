import Image from "next/image";
import GalleryModal from "./GalleryModal";
import { useState } from "react";

export default function ShowPhotos({ images }: { images: string[] }) {
    const [open, setOpen] = useState(false);
    return (
        <div className="grid grid-cols-1 md:grid-cols-[2fr_1fr] gap-2">
                
                <div className="relative h-100 rounded-l-xl overflow-hidden">
                  <Image
                    src={images[0]}
                    alt="Main Property"
                    fill
                    className="object-cover"
                  />
                </div>
        
                <div className="grid grid-rows-2 grid-cols-2 gap-2">
                  {images.slice(0,4).map((img, index) => {
                    const isLast = index === images.slice(0,4).length - 1;
        
                    return (
                      <div
                        key={index}
                        className={`relative h-48.75 overflow-hidden
                        ${index === 1 ? "rounded-r-xl" : ""}
                        ${index === 3 ? "rounded-r-xl" : ""}
                        `}
                      >
                        <Image
                          src={img}
                          alt={`Property View ${index + 1}`}
                          fill
                          className="object-cover"
                        />
        
                        {isLast && (
                          <div onClick={() => setOpen(true)} className="absolute inset-0 bg-black/50 flex items-center justify-center cursor-pointer">
                            <span  className="text-white font-semibold text-lg">
                              View all photos
                            </span>
                          </div>
                        )}
                        <GalleryModal
                            open={open}
                            onClose={() => setOpen(false)}
                            images={images}
                        />
                      </div>
                    );
                  })}
                </div>
        </div>
    )
}