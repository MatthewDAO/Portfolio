import { workVideos } from "@/lib/data";

const brands = workVideos
  .filter((v) => v.category !== "Process")
  .map((v) => v.brand);

export default function TrustMarquee() {
  const track = [...brands, ...brands];

  return (
    <div className="divider bg-surface/40 py-6">
      <div className="pause-on-hover overflow-hidden">
        <div className="animate-marquee flex w-max items-center gap-12">
          {track.map((brand, i) => (
            <span
              key={`${brand}-${i}`}
              className="font-display text-xl italic text-ink-faint whitespace-nowrap"
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
