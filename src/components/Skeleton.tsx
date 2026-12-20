type SkeletonProps = {
  length: number;
};

function Skeleton({ length }: SkeletonProps) {
  return (
    <div className="flex flex-col" aria-hidden="true">
      {Array.from({ length: Math.max(0, Math.floor(length)) }, (_, index) => (
        <div
          key={index}
          className="flex min-h-[94px] items-center gap-3 border-t border-border px-4 py-4 last:border-b"
        >
          <div className="size-10 shrink-0 animate-pulse bg-hover" />
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="h-4 w-2/5 animate-pulse bg-hover" />
            <div className="h-4 w-3/5 animate-pulse bg-hover" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default Skeleton;
