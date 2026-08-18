export default function SeriesLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="mb-12 text-center">
        <div className="h-12 w-2/3 max-w-md mx-auto bg-marvel-gray rounded animate-pulse" />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[16/9] bg-marvel-gray rounded-lg animate-pulse"
          />
        ))}
      </div>
    </div>
  )
}