import BrandLogo from "./BrandLogo";

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.07]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-6 sm:flex-row sm:px-6">
        <BrandLogo className="h-8 w-8" />
        <p className="text-xs text-zinc-400">© 2026 Our Service. All rights reserved.</p>
        <nav className="flex items-center gap-5 text-xs text-zinc-400">
          <a href="#projects" className="transition-colors hover:text-zinc-200">
            Projects
          </a>
          <a href="#contact" className="transition-colors hover:text-zinc-200">
            Contact
          </a>
        </nav>
      </div>
    </footer>
  );
}
