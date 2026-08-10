export function AlphaMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <polygon
        points="10,12 10,88 88,50"
        stroke="#F5A100"
        strokeWidth="9"
        strokeLinejoin="round"
      />
      <polygon points="38,32 38,68 74,50" fill="#F5A100" />
    </svg>
  );
}

export function AlphaLogo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className ?? ""}`}>
      {/* <AlphaMark className="h-8 w-8 shrink-0" /> */}
      <img src="/logo-alpha.png" width={60} alt="" />
      <div className="flex flex-col leading-none">
        <span className="text-xl font-bold tracking-tight text-neutral-900">
          Alpha
        </span>
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-neutral-400">
          assessoria
        </span>
      </div>
    </div>
  );
}
