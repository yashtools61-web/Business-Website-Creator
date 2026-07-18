import React from 'react';

export default function AnnouncementBar() {
  return (
    <div className="bg-primary text-primary-foreground text-xs sm:text-sm py-2 px-4 text-center overflow-hidden whitespace-nowrap">
      <div className="animate-[marquee_20s_linear_infinite] sm:animate-none inline-block sm:block w-max sm:w-auto font-medium tracking-wide">
        Quality Hardware & Building Solutions — Serving Nana Chiloda & Ahmedabad
      </div>
    </div>
  );
}