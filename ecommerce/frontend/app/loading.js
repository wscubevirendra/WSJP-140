export default function Loading() {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-brand/20 border-t-brand" aria-label="Loading" />
    </div>
  );
}
