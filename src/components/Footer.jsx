export default function Footer() {
  return (
    <footer className="bg-[#4a3327] text-white py-6 px-5">
      <div className="text-center text-sm pt-4 tracking-wide">
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold">CoffeeShop</span>. All rights reserved.
      </div>
    </footer>
  );
}
