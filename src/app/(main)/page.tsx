
"use client";
import React from "react";

import Link from "next/link";

export default function Home() {

 
  return (
    <div className="font-sans min-h-screen p-8 pb-20 sm:p-20">
      <main className="relative block">
        {/* <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        /> */}
          <Link className="my-20 inline-block font-urbanist font-bold" href="/about" prefetch={true}>About</Link>
          <Link className="my-20 inline-block font-urbanist font-bold" href="/blog" prefetch={true}>Blog2</Link>
          <div>
            <Link className="my-20 inline-block font-urbanist font-bold" href="/service" prefetch={true}>service</Link>
          </div>
      </main>
    </div>
  );
}
