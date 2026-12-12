// Loading ke time grey boxes dikhata hai (animate-pulse)
export default function ProductGridSkeleton({ count = 8 }) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="animate-pulse overflow-hidden rounded-xl bg-white">
          <div className="aspect-[3/4] bg-gray-200" />
          <div className="space-y-2 p-3">
            <div className="h-3 w-3/4 rounded bg-gray-200" />
            <div className="h-3 w-1/3 rounded bg-gray-200" />
          </div>
        </div>
      ))}
    </div>
  );
}
