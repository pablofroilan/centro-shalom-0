"use client";

import { useState } from "react";
import Link from "next/link";
import { Item } from "@/lib/item";

export default function NavItem( item:Item ) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <span className="cursor-pointer">
        {item.label}
      </span>

      {/*{item.children && open && (
        <div className="absolute top-full left-0 bg-white shadow-lg p-4">

          {item.children.map((child) => (
            <Link key={child.href} href={child.href}>
              <div className="py-1 hover:underline">
                {child.label}
              </div>
            </Link>
          ))}

        </div>
      )*/}
    </div>
  );
}