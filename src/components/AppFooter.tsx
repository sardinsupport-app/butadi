"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export function AppFooter() {
  const pathname = usePathname();
  const [isLaunchingHost, setIsLaunchingHost] = useState(false);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsLaunchingHost(
        window.location.hostname.toLowerCase().includes("launchingbutadi")
      );
    }
  }, []);

  if (pathname?.startsWith("/launching") || (isLaunchingHost && pathname === "/")) {
    return null;
  }

  return (
    <footer className="bg-[#0F2C59] text-blue-200 border-t border-blue-900/60 py-5 text-xs no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-2">
        <div>
          <span className="font-bold text-white">
            BUTADI (Buku Tamu Digital Dikbud Kendari)
          </span>{" "}
          &mdash; Pemerintah Kota Kendari, Sulawesi Tenggara
        </div>
        <div className="text-blue-300">
          Terintegrasi Real-Time 4 Portal &bull; Standar IKM PermenPAN-RB No. 14
          Tahun 2017
        </div>
      </div>
    </footer>
  );
}
