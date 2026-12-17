export default function AdminLoading() {
  return (
    <div role="status" aria-label="Loading" className="space-y-4">
      <div className="h-8 w-48 animate-pulse rounded bg-graphite/10" />
      <div className="h-4 w-80 animate-pulse rounded bg-graphite/10" />
      <div className="mt-8 h-64 animate-pulse rounded-lg bg-graphite/5" />
    </div>
  );
}
