export default function CategoryGridSkeleton() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-14">
      <div className="mx-auto mb-8 h-9 w-64 animate-pulse rounded bg-gray-200" />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 10 }).map((_, i) => (
          <div key={i} className="aspect-[3/4] animate-pulse rounded-xl bg-gray-200" />
        ))}
      </div>
    </section>
  );
}
