import { Link } from "react-router-dom";

function Navbar() {
  return (
    <header className="border-b border-zinc-800 bg-zinc-950">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Link to="/" className="text-xl font-bold text-white">
          CineSpoilerS
        </Link>

        <div className="flex items-center gap-6">
          <Link to="/" className="text-sm text-zinc-300 hover:text-white">
            Home
          </Link>

          <Link
            to="/movies"
            className="text-sm text-zinc-300 hover:text-white"
          >
            Movies
          </Link>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;