import ListingCard, { Listing } from "./ListingCard";

export default function ListingList({
  listings,
  onListingClick,
  activeId
}: {
  listings: Listing[];
  onListingClick: (l: Listing) => void;
  activeId?: string;
}) {
  return (
    <div className="flex flex-col gap-6 px-6 pb-8 pt-4">
      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
          onClick={onListingClick}
          isActive={activeId === listing.id}
        />
      ))}
      <div className="mt-4 border-t border-zinc-800 pt-8 text-center">
         <p className="text-xs font-bold uppercase tracking-widest text-zinc-600">You've reached the end</p>
      </div>
    </div>
  );
}
