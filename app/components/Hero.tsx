import Image from "next/image";
import Large_Burger from '../public/Large_Burger.png';

export default function Hero() {
  return (
    <section className="bg-yellow-50 pt-28 pb-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 px-6">
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900">
            The Crispiest <span className="text-red-600">Zinger Burger</span>
          </h1>
          <p className="mt-4 text-lg text-gray-600">
            Freshly cooked, juicy, and crispy — taste the difference!
          </p>
          <button className="mt-6 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition">
            Order Now
          </button>
        </div>
        <div className="flex-1 flex justify-center">
          <Image
            src={Large_Burger}
            alt="Zinger Burger"
            width={450}
            height={450}
            className="drop-shadow-2xl rounded-xl"
          />
        </div>
      </div>
    </section>
  );
}