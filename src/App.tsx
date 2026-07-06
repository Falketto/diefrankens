import { useEffect, useRef, useState } from "react";
import { useScroll } from "motion/react";
import { Map, type CityId } from "./components/Map";
import bochumImg from "./assets/bochum.jpg";
import kasselImg from "./assets/kassel.jpg";
import koelnImg from "./assets/koeln.jpg";
import nienburgImg from "./assets/nienburg.jpg";
import locationSlicesImg from "./assets/location-slices.jpg";
import locationSlicesRowsImg from "./assets/location-slices-rows.jpg";

type Location = {
  id: string;
  city: string;
  cityId: CityId;
  state: "NRW" | "Hessen" | "Niedersachsen";
  imageUrl: string;
  creditUrl: string;
  accentColor: string;
};

const DEFAULT_ACCENT_COLOR = "#ADD8E6";

const locs: Location[] = [
  {
    id: "koeln",
    city: "Köln",
    cityId: "CGN",
    state: "NRW",
    imageUrl: koelnImg,
    creditUrl:
      "https://www.pexels.com/de-de/foto/hohenzollernbrucke-uber-den-rhein-und-den-kolner-dom-17613813/",
    accentColor: DEFAULT_ACCENT_COLOR,
  },
  {
    id: "bochum",
    city: "Bochum",
    cityId: "BO",
    state: "NRW",
    imageUrl: bochumImg,
    creditUrl:
      "https://www.pexels.com/de-de/foto/stadt-brucke-brucken-stadtisch-25020402/",
    accentColor: DEFAULT_ACCENT_COLOR,
  },
  {
    id: "kassel",
    city: "Kassel",
    cityId: "K",
    state: "Hessen",
    imageUrl: kasselImg,
    creditUrl:
      "https://www.pexels.com/de-de/foto/schloss-wilhelmshohe-in-kassel-deutschland-36539309/",
    accentColor: DEFAULT_ACCENT_COLOR,
  },
  {
    id: "nienburg",
    city: "Nienburg",
    cityId: "N",
    state: "Niedersachsen",
    imageUrl: nienburgImg,
    creditUrl:
      "https://www.pexels.com/de-de/foto/brown-und-black-house-fotografie-1002244/",
    accentColor: DEFAULT_ACCENT_COLOR,
  },
];

function App() {
  const locationsRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: locationsRef,
    offset: ["start end", "start start"],
  });

  useEffect(() => {
    const ratios: Record<number, number> = {};
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.getAttribute("data-index"));
          ratios[index] = entry.intersectionRatio;
        });

        let bestIndex: number | null = null;
        let bestRatio = 0.5;
        Object.entries(ratios).forEach(([index, ratio]) => {
          if (ratio >= bestRatio) {
            bestRatio = ratio;
            bestIndex = Number(index);
          }
        });
        setActiveIndex(bestIndex);
      },
      { threshold: 0.5 },
    );
    sectionRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const active = activeIndex !== null ? locs[activeIndex] : null;

  return (
    <div className="w-full">
      <Map progress={scrollYProgress} active={active} />
      <div className="relative w-full h-screen">
        <div
          className="absolute inset-0 hidden bg-cover bg-center landscape:block"
          style={{ backgroundImage: `url(${locationSlicesImg})` }}
        />
        <div
          className="absolute inset-0 hidden bg-cover bg-center portrait:block"
          style={{ backgroundImage: `url(${locationSlicesRowsImg})` }}
        />
      </div>
      <div ref={locationsRef}>
        {locs.map((l, i) => (
          <div
            key={l.id}
            ref={(el) => {
              sectionRefs.current[i] = el;
            }}
            data-index={i}
            className="relative w-full h-screen"
          >
            <img src={l.imageUrl} className="h-full w-full object-cover" />
            <a
              href={l.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute bottom-2 right-2 rounded bg-black/40 px-1.5 py-0.5 text-[10px] text-white/80 hover:text-white"
            >
              Foto: Pexels
            </a>
          </div>
        ))}
      </div>
      <footer className="w-full bg-neutral-800 px-4 py-3 text-right text-white/60">
        <a
          href="https://franken-media.com/impressum"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm hover:underline"
        >
          Impressum
        </a>
      </footer>
    </div>
  );
}

export default App;
