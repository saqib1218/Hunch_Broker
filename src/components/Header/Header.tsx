import React from 'react';
import { Search, Star, Zap } from 'lucide-react';

import hunchLogo from '../../assets/Logo/hunch.png';
import Diamond from '../../assets/Logo/Diamond.png';
import Button from '../UI/Button/Button';

export default function Header() {
  const [selected, setSelected] = React.useState('Creators');

  const topTabs = ['Trending', 'New', 'Liquid'] as const;
  const categories = ['Creators', 'Pop culture', 'Politics', 'Sports', 'Business', 'Crypto'] as const;

  return (
    <header className="w-full border-b border-slate-200">
      <div className="mx-auto flex flex-col ">
        <div className="mx-auto flex w-full items-center justify-between gap-4  py-4">

        
        <div className="flex items-center gap-3">
          <img src={hunchLogo} alt="Hunch" className="h-8 w-auto" />
        </div>

        <div className="flex items-center gap-4">
          <div className="relative w-[280px] sm:w-[360px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search"
              className="w-full rounded-lg border border-slate-200 bg-[#F1F5F9] py-2 pl-10 pr-3 text-sm  placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
          </div>
          <div >
<Star  className='h-6 w-6  text-slate-700'/>
          </div>
          <div>
           
                {/* <Gem className='h-6 w-6 text-[#C63C55] fill-[#C63C55]' />/ */}
                <img src={Diamond} alt="Hunch" className="h-auto w-auto" />

          </div>
 
          <Button>Sign in</Button>
        </div>
        </div>

        <div className="flex w-full items-center gap-1  py-3">
          {topTabs.map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setSelected(tab)}
              className={`rounded-md px-2 py-1.5 text-md font-medium ${
                selected === tab ? 'bg-transparent text-black' : 'bg-transparent text-slate-500 hover:text-black'
              }`}
            >
              {tab}
            </button>
          ))}

          <div className="mx-2 h-5 w-px bg-slate-400/60" />

          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1.5 text-md font-medium ${
                selected === cat ? 'bg-transparent text-black' : 'bg-transparent text-slate-500 hover:text-black'
              }`}
            >
              {cat === 'Creators' ? <Zap className="h-4 w-4" /> : null}
              {cat}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
