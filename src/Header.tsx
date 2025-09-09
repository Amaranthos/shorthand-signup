import viteLogo from "/vite.svg";

export function Header() {
  return (
    <nav className="flex flex-row text-lg">
      <img src={viteLogo} alt="brand logo" />
      <div className="flex flex-column">Brand</div>
    </nav>
  );
}
