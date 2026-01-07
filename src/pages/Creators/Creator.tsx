import React from 'react';

import Slider from '../../components/Slider/Slider';
import Leftsidebar from './Leftsidebar';
import RightSide from './RightSide';

export default function Creator() {
  return (
    <main className="mx-auto w-full py-8">
      <div className="mb-6">
        <Slider />
      </div>

      <div className="flex flex-col gap-6 md:flex-row">
        <div className="w-full md:w-[260px] md:shrink-0">
          <Leftsidebar />
        </div>

        <div className="min-w-0 flex-1">
          <RightSide />
        </div>
      </div>
    </main>
  );
}
