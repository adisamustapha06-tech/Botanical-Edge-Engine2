interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
  subtitle?: string;
}

export function BrandMark({ size = 'md', subtitle }: BrandMarkProps) {
  const iconSize = size === 'lg' ? 36 : size === 'sm' ? 28 : 30;
  const textSize =
    size === 'lg'
      ? 'text-3xl tracking-tight'
      : size === 'sm'
        ? 'text-lg tracking-tight'
        : 'text-xl tracking-tight';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width={iconSize}
        height={iconSize}
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M18 2.5L31.4 10.25V25.75L18 33.5L4.6 25.75V10.25L18 2.5Z"
          fill="#14532D"
        />
        <path
          d="M18 9.5C13.8 11.4 11.5 15.2 11.5 19.6C11.5 23.2 14.4 26 18 26C21.6 26 24.5 23.2 24.5 19.6C24.5 15.2 22.2 11.4 18 9.5Z"
          fill="#F5F6F4"
        />
        <path
          d="M18 11.8V24.2"
          stroke="#14532D"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M18 17L21.5 14.8M18 20.5L14.5 18.3"
          stroke="#84CC16"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className="flex flex-col leading-none">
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
