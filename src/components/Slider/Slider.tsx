import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import slide from '../../assets/profile/slide.jpg';
import slide1 from '../../assets/profile/slide1.jpg';
import slide2 from '../../assets/profile/slide2.jpg';
import v1 from '../../assets/profile/v1.png';
import f1 from '../../assets/profile/f1.png';
import { sliderMockData } from '../../data/mockSliderData';

const baseSlides = [slide, slide1, slide2];

const ITEM_WIDTH = 146;
const ITEM_HEIGHT = 230;
const ITEM_GAP = 8;

export default function Slider() {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [itemsPerView, setItemsPerView] = React.useState(1);
  const containerRef = React.useRef<HTMLDivElement | null>(null);

  const items = React.useMemo(() => {
    return Array.from({ length: 15 }, (_, i) => baseSlides[i % baseSlides.length]);
  }, []);

  React.useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const width = el.clientWidth;
      const per = Math.max(1, Math.floor((width + ITEM_GAP) / (ITEM_WIDTH + ITEM_GAP)));
      setItemsPerView(per);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);

    return () => ro.disconnect();
  }, []);

  const maxIndex = Math.max(0, items.length - itemsPerView);

  const goTo = (index: number) => {
    if (maxIndex === 0) {
      setActiveIndex(0);
      return;
    }

    if (index < 0) {
      setActiveIndex(maxIndex);
      return;
    }

    if (index > maxIndex) {
      setActiveIndex(0);
      return;
    }

    setActiveIndex(index);
  };

  const next = () => goTo(activeIndex + 1);
  const prev = () => goTo(activeIndex - 1);

  return (
    <div className="w-full">
      <div className="relative">
        <div ref={containerRef} className="overflow-hidden">
          <div
            className="flex gap-4 transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * (ITEM_WIDTH + ITEM_GAP)}px)` }}
          >
            {items.map((src, idx) => {
              const data = sliderMockData[idx % sliderMockData.length];

              return (
                <div
                  key={idx}
                  className="relative shrink-0 overflow-hidden rounded-lg bg-slate-100"
                  style={{ width: ITEM_WIDTH, height: ITEM_HEIGHT }}
                >
                  <img
                    src={src}
                    alt={`slide-${idx + 1}`}
                    className="h-full w-full object-cover"
                    loading={idx < itemsPerView ? 'eager' : 'lazy'}
                  />
                  <div className="pointer-events-none absolute inset-0">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                    <div className="absolute left-0 right-0 top-[60%] h-px bg-slate-400/70" />
                    <div className="absolute inset-x-0 bottom-0 top-[60%] bg-black/10 backdrop-blur-sm" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 top-[60%] p-2 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-md font-semibold">{data.name}</span>
                      <span className="inline-flex h-4 w-6 aspect-square items-center justify-center rounded-lg bg-[#34D399] text-xs font-semibold leading-none text-black">
                        {data.number}
                      </span>
                    </div>
                    <div className="mt-1  flex flex-col gap-1 text-sm text-slate-100">
                          <div className="flex items-center justify-between">
                        <span className="opacity-80">Volume</span>
                        <span className="flex items-center gap-1 font-semibold">
                          ${data.volume}K
                          <img src={v1} alt="Volume" className="h-2 w-2" />
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="opacity-80">Followers</span>
                        <span className="flex items-center gap-1 font-semibold">
                          {data.followers}K
                          <img src={f1} alt="Followers" className="h-2 w-2" />
                        </span>
                      </div>
                    
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button
          type="button"
          onClick={prev}
          className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-400 bg-white p-2 text-slate-700 shadow hover:bg-slate-50"
          aria-label="Previous"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={next}
          className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-400 bg-white p-2 text-slate-700 shadow hover:bg-slate-50"
          aria-label="Next"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}
