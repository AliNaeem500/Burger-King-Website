import Image from "next/image";
import OIP from '../public/OIP.jpg'
const menuItems = [
  { name: "Classic Zinger", price: "$5.99", img: "/OIP.jpg" },
  { name: "Cheese Zinger", price: "$6.49", img: "/burger2.png" },
  { name: "Spicy Zinger", price: "$6.99", img: "/burger3.png" },
];

export default function Menu() {
  return (
    <section id="menu" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto text-center px-6">
        <h2 className="text-4xl font-bold text-gray-900">Our Menu</h2>
        <p className="text-gray-600 mt-2">Delicious burgers made fresh for you</p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10">
          {menuItems.map((item, index) => (
            <div
              key={index}
              className="bg-yellow-50 rounded-xl shadow-md hover:scale-105 transition"
            >
              <Image
                src={OIP}
                alt={item.name}
                width={300}
                height={300}
                className="rounded-t-xl"
              />
              <div className="p-4">
                <h3 className="text-xl font-semibold">{item.name}</h3>
                <p className="text-red-600 font-bold">{item.price}</p>
                <button className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700">
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}