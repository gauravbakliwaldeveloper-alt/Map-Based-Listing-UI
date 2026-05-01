"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import ListingList from "@/components/ListingList";
import listingsData from "@/data/listings.json";
import { Listing } from "@/components/ListingCard";

const MapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full w-full items-center justify-center rounded-[2rem] border border-zinc-800 bg-zinc-900">
      <div className="animate-pulse text-sm font-bold tracking-widest text-zinc-500">LOADING MAP...</div>
    </div>
  ),
});

export default function Home() {
  const [activeListing, setActiveListing] = useState<Listing | null>(null);

  const categories = ["All Stays", "Luxury", "Cabins", "Beachfront", "Trending"];

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-zinc-950 text-zinc-50 md:flex-row">
      
      {/* Left Panel: Header, Filters, Listings */}
      <aside className="flex h-[50%] w-full flex-col border-r border-zinc-800 bg-zinc-950 md:h-full md:w-[50%] lg:w-[45%] xl:w-[40%]">
        
        {/* Section 1: Header (Fixed) */}
        <header className="flex h-20 shrink-0 items-center justify-between border-b border-zinc-800 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-600 shadow-lg shadow-rose-600/20">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h1 className="text-2xl font-black tracking-tighter text-white">GEOSTAYS</h1>
          </div>
          <div className="h-10 w-10 overflow-hidden rounded-full border-2 border-zinc-800 bg-zinc-900">
            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" className="h-full w-full object-cover" />
          </div>
        </header>

        {/* Section 2: Filters (Fixed) */}
        <div className="shrink-0 border-b border-zinc-800 px-6 py-4">
          <h2 className="text-xl font-black tracking-tight text-zinc-100">Stays in Indore</h2>
          <p className="mt-1 text-sm text-zinc-400">Over {listingsData.length} unique places to stay</p>
          
          <div className="mt-4 flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat, i) => (
              <button
                key={cat}
                className={`whitespace-nowrap rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                  i === 0 
                  ? "border-rose-600 bg-rose-600 text-white shadow-md shadow-rose-600/20" 
                  : "border-zinc-800 bg-zinc-900 text-zinc-400 hover:border-zinc-700 hover:text-zinc-100"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Section 3: Scrollable Listing */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <ListingList
            listings={listingsData as Listing[]}
            onListingClick={(l) => setActiveListing(l)}
            activeId={activeListing?.id}
          />
        </div>
      </aside>

      {/* Right Panel: Map with padding and rounded corners */}
      <main className="relative hidden h-full flex-1 bg-zinc-950 p-6 md:block">
        <div className="h-full w-full overflow-hidden rounded-[2rem] border border-zinc-800 shadow-2xl">
          <MapView
            listings={listingsData as Listing[]}
            activeListing={activeListing}
          />
        </div>
      </main>

      {/* Mobile Map Button */}
      <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 md:hidden">
        <button className="flex items-center gap-2 rounded-full bg-zinc-100 px-6 py-3 text-sm font-black text-zinc-900 shadow-2xl">
          View Map
        </button>
      </div>

    </div>
  );
}
