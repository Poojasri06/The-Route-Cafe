import { useEffect, useState } from "react";

// Live Google listing data (up to 5 reviews and 10 photos). Needs VITE_GOOGLE_MAPS_KEY.
export const PLACE_ID = "ChIJw94Hwnk1qjsRMmL3HV0syVQ";
export const listingUrl = `https://www.google.com/maps/search/?api=1&query=The+Route+Cafe&query_place_id=${PLACE_ID}`;
export type Listing = {
  rating?: number; count?: number;
  reviews: { name: string; text: string; stars: number; link?: string }[];
  photos: { url: string; by: string }[];
};
let cache: Promise<Listing | null> | undefined;

function load(key: string) {
  return new Promise<Listing | null>((resolve) => {
    const w = window as any;
    w.__gmaps = async () => {
      try {
        const { Place } = await w.google.maps.importLibrary("places");
        const p = new Place({ id: PLACE_ID });
        await p.fetchFields({ fields: ["rating", "userRatingCount", "reviews", "photos"] });
        resolve({
          rating: p.rating, count: p.userRatingCount,
          reviews: (p.reviews ?? []).map((r: any) => ({ name: r.authorAttribution?.displayName ?? "Google user", text: r.text ?? "", stars: r.rating ?? 0, link: r.authorAttribution?.uri })),
          photos: (p.photos ?? []).map((f: any) => ({ url: f.getURI({ maxWidth: 800 }), by: f.authorAttributions?.[0]?.displayName ?? "Google user" })),
        });
      } catch { resolve(null); }
    };
    const s = document.createElement("script");
    s.src = `https://maps.googleapis.com/maps/api/js?key=${key}&loading=async&callback=__gmaps`;
    s.onerror = () => resolve(null);
    document.head.appendChild(s);
  });
}

export function useGoogle() {
  const [data, setData] = useState<Listing | null>(null);
  useEffect(() => {
    const key = (import.meta as any).env.VITE_GOOGLE_MAPS_KEY;
    if (key) (cache ??= load(key)).then(setData);
  }, []);
  return data;
}
