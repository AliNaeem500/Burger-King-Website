"use client";
import Image from "next/image";
import Link from "next/link";
import Logo from '../public/Logo.jpg';

export default function Navbar() {
  return (
    <nav className="w-full fixed top-0 left-0 bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <Image src= {Logo} alt= "Network Error" width={40} height={40} />
          <span className="font-bold text-xl text-red-600">ZingerBurgerKing</span>
        </Link>
        <div className="hidden md:flex gap-8 text-lg font-medium">
          <Link href="/">Home</Link>
          <Link href="#menu">Menu</Link>
          <Link href= "/Reviews" >Review</Link>
          <Link href="#contact">Contact</Link>
        </div>
        <button className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition">
          Order Now
        </button>
      </div>
    </nav>
  );
}