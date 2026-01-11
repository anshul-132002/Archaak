import Link from "next/link";
import React from "react";

function Header() {
  return (
    <header className="fixed text-zinc-50 top-0 left-0 w-full h-16 z-50  bg-opacity-90 backdrop-blur-md flex items-center justify-between">
      <Link href={"/"} className="text-xl font-mono p-4">
        Archaak
      </Link>
      <div>
        <ul className="flex gap-4 p-4">
          <Link href={"/parallex"} className="hover:underline cursor-pointer">
            Parallex
          </Link>
        </ul>
      </div>
    </header>
  );
}

export default Header;
