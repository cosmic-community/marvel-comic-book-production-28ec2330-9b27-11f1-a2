export default function Footer() {
  return (
    <footer className="bg-marvel-black border-t-4 border-marvel-red mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="text-2xl">💥</span>
            <span className="font-comic text-xl text-white tracking-wide">
              MARVEL <span className="text-marvel-red">VAULT</span>
            </span>
          </div>
          <p className="text-gray-400 text-sm text-center">
            Fan-made comic book showcase. Marvel and all related characters
            are trademarks of Marvel Entertainment, LLC.
          </p>
        </div>
        <div className="mt-6 pt-6 border-t border-marvel-gray text-center text-gray-500 text-xs">
          &copy; {new Date().getFullYear()} Marvel Vault. Built for comic
          fans, by comic fans.
        </div>
      </div>
    </footer>
  )
}