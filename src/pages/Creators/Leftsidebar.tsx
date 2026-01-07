import React from 'react';
import { Flame, Radio, Swords, TrendingUp } from 'lucide-react';

import avatar1 from '../../assets/profile/card.jpg';
import avatar2 from '../../assets/profile/card1.jpg';

type PopularItem = {
  name: string;
  number: number;
  avatar: string;
};

const popularItems: PopularItem[] = [
  { name: 'Ava Johnson', number: 128, avatar: avatar1 },
  { name: 'Noah Williams', number: 96, avatar: avatar2 },
  { name: 'Sophia Brown', number: 84, avatar: avatar1 },
  { name: 'Liam Davis', number: 72, avatar: avatar2 },
  { name: 'Isabella Miller', number: 61, avatar: avatar1 },
];

export default function Leftsidebar() {
  return (
    <aside className="w-full max-w-[260px]">
      <div className="flex flex-col gap-2">
        <button type="button" className="flex items-center gap-3 rounded-md px-2 py-2 text-slate-700 hover:bg-slate-100">
          <Radio className="h-5 w-5 text-[#EF4444]" />
          <span className="text-md font-medium">Live</span>
        </button>

        <button type="button" className="flex items-center gap-3 rounded-md px-2 py-2 text-slate-700 hover:bg-slate-100">
          <TrendingUp className="h-5 w-5" />
          <span className="text-md font-medium">Trading</span>
        </button>

        <button type="button" className="flex items-center gap-3 rounded-md px-2 py-2 text-slate-700 hover:bg-slate-100">
          <Swords className="h-5 w-5" />
          <span className="text-md font-medium">Battle</span>
        </button>

        <div className="mt-3 flex items-center gap-2 px-2">
          <Flame className="h-4 w-4 text-[#F97316]" />
          <span className="text-md font-semibold tracking-wide text-slate-500">POPULAR</span>
        </div>

        <div className="mt-1 flex flex-col">
          {popularItems.map((item) => (
            <button
              key={item.name}
              type="button"
              className="flex items-center justify-between gap-3 rounded-md px-2 py-2 hover:bg-slate-100"
            >
              <div className="flex min-w-0 items-center gap-3">
                <img
                  src={item.avatar}
                  alt={item.name}
                  className="h-8 w-8 shrink-0 rounded-full object-cover"
                />
                <span className="truncate text-md font-medium text-slate-700">{item.name}</span>
              </div>
              <span className="text-sm font-medium text-slate-500">{item.number}</span>
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
