export default function Navbar() {
    return (
      <header className="sticky top-0 z-10 border-b border-gray-200 bg-white/80 backdrop-blur">
        <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4">
          <a href="#" className="font-semibold">
            Your Name
          </a>
  
          <div className="flex gap-4 text-sm text-gray-700">
            <a href="#education" className="hover:text-black">
              Education
            </a>
            <a href="#experience" className="hover:text-black">
              Experience
            </a>
            <a href="#projects" className="hover:text-black">
              Projects
            </a>
            <a href="#contact" className="hover:text-black">
              Contact
            </a>
          </div>
        </nav>
      </header>
    );
  }