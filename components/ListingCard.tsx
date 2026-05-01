import Image from "next/image";

export interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  rating: number;
  location: string;
  coords: [number, number];
  image: string;
  type: string;
}

export default function ListingCard({
  listing,
  onClick,
  isActive
}: {
  listing: Listing;
  onClick: (l: Listing) => void;
  isActive?: boolean;
}) {
  return (
    <div
      onClick={() => onClick(listing)}
      className={`group flex items-stretch cursor-pointer overflow-hidden rounded-2xl border transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 ${isActive
        ? "border-rose-500 bg-zinc-900 shadow-rose-500/10"
        : "border-zinc-800 bg-zinc-900/40 hover:border-zinc-700 hover:bg-zinc-900"
        }`}
    >
      {/* Image Section */}
      <div className="relative w-36 flex-shrink-0 sm:w-56 h-full min-h-[180px]">
        <Image
          style={{ minHeight: 'fit-content' }}
          src={listing.image}
          alt={listing.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {/* Overlay Tag */}
        <div className="absolute left-3 top-3 rounded-md bg-black/60 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
          {listing.type}
        </div>
      </div>

      {/* Content Section */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">{listing.location}</p>
              <h3 className="mt-1 text-lg font-bold text-zinc-100 transition-colors group-hover:text-rose-400">
                {listing.title}
              </h3>
            </div>
            <div className="flex items-center gap-1 rounded-full bg-zinc-800 px-2 py-1">
              <span className="text-xs">⭐</span>
              <span className="text-xs font-bold text-zinc-200">{listing.rating}</span>
            </div>
          </div>
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-400">
            {listing.description}
          </p>
        </div>

        <div className="mt-4 flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-[10px] font-bold uppercase text-zinc-500">Total Price</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-black text-white">${listing.price}</span>
              <span className="text-xs font-medium text-zinc-500">/ night</span>
            </div>
          </div>
          <button className="rounded-xl bg-rose-600 px-5 py-2.5 text-xs font-bold text-white shadow-lg shadow-rose-600/20 transition-all hover:bg-rose-500 active:scale-95">
            Book
          </button>
        </div>
      </div>
    </div>
  );
}
