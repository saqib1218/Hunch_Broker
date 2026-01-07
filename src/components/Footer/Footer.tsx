import React from 'react';

import xIcon from '../../assets/icon/X.png';
import instaIcon from '../../assets/icon/insta.png';
import tiktokIcon from '../../assets/icon/tiktok.png';

export default function Footer() {
  const links = ['Docs', 'Legal', 'API', 'Support', 'News', 'Leaderboard'] as const;

  return (
    <footer className="w-full">
      <div className="mx-auto flex  items-center justify-between gap-4 py-4">
        <div className="flex flex-wrap items-center gap-1">
          {links.map((label) => (
            <button
              key={label}
              type="button"
              className="rounded-md bg-transparent px-2 py-1.5 text-md font-medium text-slate-500 hover:text-black"
            >
              {label}
            </button>
          ))}

          <div className="mx-2 h-5 w-px bg-slate-400/60" />

          <button
            type="button"
            className="rounded-md bg-transparent px-2 py-1.5 text-md font-medium text-slate-500 hover:text-black"
          >
            Create dashboard
          </button>
        </div>

        <div className="flex items-center gap-3">
          <button type="button" className="rounded-md p-1 hover:bg-slate-100" aria-label="X">
            <img src={xIcon} alt="X" className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-md p-1 hover:bg-slate-100"
            aria-label="Instagram"
          >
            <img src={instaIcon} alt="Instagram" className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="rounded-md p-1 hover:bg-slate-100"
            aria-label="TikTok"
          >
            <img src={tiktokIcon} alt="TikTok" className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
