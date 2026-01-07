import React from 'react';
import { Search, Star } from 'lucide-react';

import Divider from '../../components/UI/Divider/Divider';
import VerticalDivider from '../../components/UI/VerticalDivider/VerticalDivider';
import card from '../../assets/profile/card.jpg';
import card1 from '../../assets/profile/card1.jpg';
import slide from '../../assets/profile/slide.jpg';
import slide1 from '../../assets/profile/slide1.jpg';
import slide2 from '../../assets/profile/slide2.jpg';
import { mockLiveData } from '../../data/mockLiveData';

export default function RightSide() {
  const rows = React.useMemo(() => Array.from({ length: 3 }, (_, i) => i), []);

  const images = React.useMemo(() => [card, card1, slide, slide1, slide2], []);

  const LiveCard = ({ imageSrc }: { imageSrc: string }) => (
    <div className="flex w-full gap-3 py-4">
      <img
        src={imageSrc}
        alt="Live"
        className="h-[170px] w-[170px] shrink-0 rounded-lg object-cover"
      />
      <div className="min-w-0 flex-1 flex h-[170px] flex-col">
        <div className="text-md font-semibold text-slate-800">{mockLiveData.question}</div>

        <div className="flex flex-1 items-center">
          <div className="mt-2 w-full space-y-4 text-sm">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0 truncate text-slate-700">
                Above {mockLiveData.value1} Million
              </div>
              <div className="shrink-0 flex items-center gap-2">
                <div className="font-semibold text-lg text-slate-800">{mockLiveData.percentage1}</div>
                <div className="inline-flex overflow-hidden">
                  <button
                    type="button"
                    className="bg-green-100 px-3 py-2 text-xs font-semibold text-green-700 rounded-l-md"
                  >
                    YES
                  </button>
                  <button
                    type="button"
                    className="-ml-px bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 rounded-r-md"
                  >
                    NO
                  </button>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0 truncate text-slate-700">
                Above {mockLiveData.value2} Million
              </div>
              <div className="shrink-0 flex items-center gap-2">
                <div className="font-semibold text-lg text-slate-800">{mockLiveData.percentage2}</div>
                <div className="inline-flex overflow-hidden">
                  <button
                    type="button"
                    className="bg-green-100 px-3 py-1 text-xs font-semibold text-green-700 rounded-l-md"
                  >
                    YES
                  </button>
                  <button
                    type="button"
                    className="-ml-px bg-red-100 px-3 py-2 text-xs font-semibold text-red-700 rounded-r-md"
                  >
                    NO
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 text-sm">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#EF4444]" />
            <span className="font-medium text-sm text-slate-500">LIVE</span>
            <span className="font-semibold text-slate-600">{mockLiveData.volume} Vol.</span>
          </div>

          <Star className="h-4 w-4 text-slate-500" />
        </div>
      </div>
    </div>
  );

  return (
    <section className="w-full">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-2xl font-semibold text-slate-800">Live</h2>

        <div className="relative w-[280px] sm:w-[360px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search creator" 
            className="w-full rounded-lg border border-slate-200 bg-[#F1F5F9] py-2 pl-10 pr-3 text-sm placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
          />
        </div>
      </div>

      <div className="mt-4">
        <Divider />
      </div>

      <div className="w-full">
        {rows.map((row) => (
          <div key={row}>
            <div className="flex items-stretch gap-4">
              <div className="min-w-0 flex-1">
                <LiveCard imageSrc={images[(row * 2) % images.length]} />
              </div>

              <div className="flex self-stretch py-4">
                <VerticalDivider className="h-full " />
              </div>

              <div className="min-w-0 flex-1">
                <LiveCard imageSrc={images[(row * 2 + 1) % images.length]} />
              </div>
            </div>

            <Divider />
          </div>
        ))}
      </div>
    </section>
  );
}
