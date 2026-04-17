'use client';

import { cn } from '@/lib/utils';

const announcementText =
  'Free shipping on orders over ৳1500  •  Cash on Delivery Available  •  Trusted by 10,000+ customers  •  Quality Guaranteed  •  Easy Returns';

export default function AnnouncementBar() {
  return (
    <div className="relative w-full overflow-hidden bg-[#2D4168] py-2">
      {/* Gradient fade edges */}
      <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-[#2D4168] to-transparent" />
      <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-[#2D4168] to-transparent" />

      <div className="animate-marquee flex whitespace-nowrap">
        {/* Duplicate the text for seamless infinite loop */}
        <span className="mx-8 inline-block text-sm font-bold tracking-wide text-white">
          {announcementText}
        </span>
        <span className="mx-8 inline-block text-sm font-bold tracking-wide text-white">
          {announcementText}
        </span>
      </div>
    </div>
  );
}
