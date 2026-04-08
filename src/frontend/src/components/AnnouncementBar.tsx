import { useEffect, useState } from "react";

const ANNOUNCEMENTS = [
  "🚚 FREE SHIPPING ON ORDERS OVER $75 — LIMITED TIME",
  "🔥 DEALS OF THE DAY: UP TO 40% OFF SELECT STYLES",
  "🏆 NEW ARRIVALS: VELOCITY PRO X — SHOP NOW",
  "⚡ FLASH SALE: EXTRA 15% OFF WITH CODE SOLE15",
  "🎁 FREE GIFT WITH ORDERS OVER $150",
];

export function AnnouncementBar() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIndex((i) => (i + 1) % ANNOUNCEMENTS.length);
        setVisible(true);
      }, 300);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-accent text-accent-foreground py-2 px-4 text-center text-xs font-bold tracking-widest uppercase overflow-hidden">
      <span
        className="inline-block transition-all duration-300"
        style={{
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(-8px)",
        }}
        data-ocid="announcement-bar-text"
      >
        {ANNOUNCEMENTS[index]}
      </span>
    </div>
  );
}
