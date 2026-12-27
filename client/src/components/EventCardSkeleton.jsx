export default function EventCardSkeleton() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-base-200 bg-base-100 shadow-sm">
      <div className="skeleton h-52 w-full rounded-none"></div>
      <div className="flex flex-1 flex-col p-5">
        <div className="skeleton h-6 w-4/5"></div>
        <div className="skeleton mt-3 h-4 w-full"></div>
        <div className="skeleton mt-2 h-4 w-2/3"></div>
        <div className="mt-4 space-y-2">
          <div className="skeleton h-4 w-3/4"></div>
          <div className="skeleton h-4 w-1/2"></div>
        </div>
        <div className="skeleton mt-6 h-9 w-full rounded-lg"></div>
      </div>
    </div>
  );
}
