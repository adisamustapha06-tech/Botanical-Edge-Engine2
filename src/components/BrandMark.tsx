interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  subtitle?: string;
}

export function BrandMark({ size = 'md', subtitle }: BrandMarkProps) {
  const iconSize = size === 'lg' ? 44 : size === 'sm' ? 38 : 40;
  const textSize =
    size === 'lg'
      ? 'text-3xl tracking-tight'
      : size === 'sm'
        ? 'text-lg tracking-tight'
        : 'text-xl tracking-tight';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <img
        src="/logo.png"
        alt="BEE logo"
        width={iconSize}
        height={iconSize}
        decoding="async"
        className="shrink-0 object-contain aspect-square"
        style={{ width: iconSize, height: iconSize }}
      />
      <span className="flex flex-col leading-none text-left">
        <span className={`font-display font-black text-[#17201A] ${textSize}`}>BEE</span>
        {subtitle && (
          <span className="text-[11px] font-medium text-[#4C5950] mt-0.5 tracking-normal">
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}
