"use client";

import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import { Listing } from "./ListingCard";

// Fix for Leaflet marker icons in Next.js
const customIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

interface MapViewProps {
  listings: Listing[];
  activeListing: Listing | null;
}

function MapController({ activeListing }: { activeListing: Listing | null }) {
  const map = useMap();

  useEffect(() => {
    if (activeListing) {
      map.flyTo(activeListing.coords, 14, {
        duration: 2,
        easeLinearity: 0.2,
      });
    }
  }, [activeListing, map]);

  return null;
}

export default function MapView({ listings, activeListing }: MapViewProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  const initialCenter: [number, number] = [22.7196, 75.8577]; // Indore
  const initialZoom = 12;

  return (
    <div className="relative h-full w-full overflow-hidden dark-map">
      <MapContainer
        center={initialCenter}
        zoom={initialZoom}
        scrollWheelZoom={true}
        className="h-full w-full"
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {listings.map((listing) => (
          <Marker
            key={listing.id}
            position={listing.coords}
            icon={customIcon}
          >
            <Popup className="custom-popup">
              <div className="p-2 min-w-[150px]">
                <div className="relative mb-2 h-24 w-full overflow-hidden rounded-lg">
                  <img src={listing.image} alt={listing.title} className="h-full w-full object-cover" />
                </div>
                <p className="font-black text-zinc-900 dark:text-zinc-100">{listing.title}</p>
                <div className="mt-1 flex items-center justify-between">
                  <p className="text-xs font-bold text-rose-600">${listing.price} / night</p>
                  <div className="flex items-center gap-1 text-[10px] font-bold">
                    ⭐ {listing.rating}
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        <MapController activeListing={activeListing} />
      </MapContainer>

      {/* Floating Controls */}
      <div className="absolute right-6 top-6 z-[1000] flex flex-col gap-3">
        <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white/90 text-zinc-900 shadow-xl backdrop-blur-md transition-all hover:bg-white active:scale-95 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
        </button>
        <button className="flex h-10 w-10 items-center justify-center rounded-xl border border-zinc-200 bg-white/90 text-zinc-900 shadow-xl backdrop-blur-md transition-all hover:bg-white active:scale-95 dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-white">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
          </svg>
        </button>
      </div>

      <div className="absolute bottom-6 left-6 z-[1000]">
        <div className="rounded-2xl border border-white/10 bg-zinc-900/90 px-4 py-2 text-white shadow-2xl backdrop-blur-xl">
          <p className="text-[10px] font-black uppercase tracking-[0.2em]">Map Explorer • Indore</p>
        </div>
      </div>
    </div>
  );
}
