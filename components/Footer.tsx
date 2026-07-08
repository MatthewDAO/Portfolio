export default function Footer() {
  return (
    <footer className="divider">
      <div className="mx-auto flex max-w-6xl flex-col-reverse items-center gap-4 px-6 py-8 text-xs text-ink-faint sm:flex-row sm:justify-between">
        <span>© 2026 Matthew Dao</span>
        <nav className="flex items-center gap-6">
          <a href="#top" className="hover:text-ink-muted transition-colors">Intro</a>
          <a href="#work" className="hover:text-ink-muted transition-colors">Work</a>
          <a href="#writing" className="hover:text-ink-muted transition-colors">Writing</a>
        </nav>
      </div>
    </footer>
  );
}
