import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-32 text-center">
      <h1 className="font-comic text-7xl text-marvel-red tracking-wide">
        404
      </h1>
      <p className="font-comic text-3xl text-white tracking-wide mt-4">
        Page Lost in the Multiverse
      </p>
      <p className="text-gray-400 mt-4">
        This page doesn&apos;t exist in this reality. Maybe try another
        universe?
      </p>
      <Link
        href="/"
        className="inline-block mt-8 bg-marvel-red hover:bg-marvel-red-dark text-white font-bold uppercase tracking-wider px-8 py-4 rounded transition-colors shadow-lg"
      >
        Return Home
      </Link>
    </div>
  )
}