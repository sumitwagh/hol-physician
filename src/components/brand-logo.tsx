interface Props { size?: number; showText?: boolean; light?: boolean }
export function BrandLogo({ size = 28, showText = true, light = false }: Props) {
  return (
    <div className="flex items-center gap-2.5">
      <svg width={size} height={(size * 40) / 30} viewBox="0 0 30 40" fill="none" aria-hidden>
        <path d="M15 0L20.4545 5.33333L0 25.3333V14.6667L15 0Z" fill="#06D1D4" />
        <path d="M2.90827 28.177L15 40L30 25.3334V14.6667L20.4545 5.33337L0 25.3334L0.0041688 25.3375L20.4545 5.33337V20.6667L11.25 29.6667V20.1324L2.90827 28.177Z" fill={light ? "#ffffff" : "#3628A0"} />
      </svg>
      {showText && (
        <div className="flex flex-col leading-none">
          <span className={`text-[15px] font-bold tracking-tight ${light ? "text-white" : "text-foreground"}`}>HOL</span>
          <span className={`text-[10px] font-medium tracking-wider uppercase ${light ? "text-white/60" : "text-muted-foreground"}`}>Optimization Lab</span>
        </div>
      )}
    </div>
  );
}
