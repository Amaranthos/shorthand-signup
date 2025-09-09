import viteLogo from "/vite.svg";

export function Header() {
  return (
    <header className="flex flex-row py-2 bg-gray-900 mb-10">
      <img src={viteLogo} className="mx-3" alt="brand logo" />
      <div className="text-xl text-white/80">Brand</div>
    </header>
  );
}
