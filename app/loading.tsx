export default function HomeLoading() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <div className="h-16 w-3/4 max-w-xl mx-auto bg-marvel-gray rounded animate-pulse mb-6" />
      <div className="h-6 w-1/2 max-w-md mx-auto bg-marvel-gray rounded animate-pulse mb-16" />
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[2/3] bg-marvel-gray rounded-lg animate-pulse"
          />
        ))}
      </div>
    </div>
  )
}