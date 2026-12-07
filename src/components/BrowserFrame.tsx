export default function BrowserFrame({
  address,
  children,
}: {
  address: string;
  children: React.ReactNode;
}) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-line bg-white shadow-[0_24px_60px_-28px_rgba(12,27,58,0.35)]">
      <div className="flex items-center gap-3 border-b border-line bg-morning px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#E5E7EB]" />
        </div>
        <div className="mx-auto rounded-md bg-white px-3 py-0.5 text-xs text-slate">
          {address}
        </div>
        <div className="w-[42px]" aria-hidden="true" />
      </div>
      {children}
    </figure>
  );
}
