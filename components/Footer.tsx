export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-background px-6 py-7 sm:px-10 lg:px-16">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
        <p className="text-xs text-text-secondary">
          © {new Date().getFullYear()} Muhammad Fahri. All rights reserved.
        </p>
        <p className="text-xs text-text-secondary/70">Next.js · TypeScript · Tailwind CSS</p>
      </div>
    </footer>
  )
}
