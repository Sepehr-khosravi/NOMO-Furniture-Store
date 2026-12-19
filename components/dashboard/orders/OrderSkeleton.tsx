export default function OrderSkeleton() {
  return (
    <div className="animate-pulse rounded-[28px] border border-[#e8e4da] bg-[#fffefa] p-6">
      <div className="flex items-center justify-between">
        <div>
          <div className="h-2.5 w-12 rounded bg-[#eae7de]" />
          <div className="mt-2 h-4 w-20 rounded bg-[#eae7de]" />
        </div>

        <div className="h-8 w-28 rounded-full bg-[#edf0e9]" />
      </div>

      <div className="mt-6 flex gap-3">
        <div className="h-14 w-14 rounded-2xl bg-[#eeece4]" />

        <div className="flex-1">
          <div className="h-3 w-40 rounded bg-[#eae7de]" />
          <div className="mt-2 h-2.5 w-24 rounded bg-[#eae7de]" />
        </div>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#eeeae1] pt-5">
        <div>
          <div className="h-2.5 w-24 rounded bg-[#eae7de]" />
          <div className="mt-2 h-4 w-28 rounded bg-[#eae7de]" />
        </div>

        <div className="h-11 w-28 rounded-xl bg-[#344534]/15" />
      </div>
    </div>
  );
}