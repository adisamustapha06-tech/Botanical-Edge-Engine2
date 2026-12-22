import { useEffect, useState, type ComponentType } from 'react';
import { Sprout } from 'lucide-react';

interface IconProps {
  className?: string;
  strokeWidth?: number;
  'aria-hidden'?: boolean | 'true' | 'false';
}

export interface AppPhotoProps {
  src?: string | null;
  alt: string;
  width: number;
  height: number;
  aspectClass?: string;
  roundedClass?: string;
  objectPositionClass?: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  /** Thin-line icon shown in fallback block if image is missing or fails to load */
  fallbackIcon?: ComponentType<IconProps>;
  /** Short card name shown in fallback block if image is missing or fails to load */
  fallbackLabel?: string;
  /** Compact fallback (e.g. for small circular/square crop thumbnails) */
  compactFallback?: boolean;
  /** Optional small lime icon pinned neatly to one corner */
  cornerIcon?: ComponentType<IconProps>;
  cornerPosition?: 'top-right' | 'top-left' | 'bottom-right';
  /** Dark theme corner chip (for primary leaf-green cards) */
  cornerTone?: 'light' | 'dark';
}

export function AppPhoto({
  src,
  alt,
  width,
  height,
  aspectClass = 'aspect-[16/10]',
  roundedClass = 'rounded-2xl',
  objectPositionClass = 'object-center',
  className = '',
  imgClassName = '',
  priority = false,
  fallbackIcon: FallbackIcon = Sprout,
  fallbackLabel,
  compactFallback = false,
  cornerIcon: CornerIcon,
  cornerPosition = 'top-right',
  cornerTone = 'light',
}: AppPhotoProps) {
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setFailed(!src);
  }, [src]);

  const cornerPosClass =
    cornerPosition === 'top-left'
      ? 'top-2.5 left-2.5'
      : cornerPosition === 'bottom-right'
        ? 'bottom-2.5 right-2.5'
        : 'top-2.5 right-2.5';

  const cornerToneClass =
    cornerTone === 'dark'
      ? 'bg-[#14532D]/90 text-[#A3E635] border-[#0F3F22]'
      : 'bg-white/95 text-[#4D7C0F] border-[#E2E7DF]';

  return (
    <div
      className={`relative w-full overflow-hidden bg-[#EEF6EC] ${aspectClass} ${roundedClass} ${className}`}
    >
      {!failed && src ? (
        <img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? 'eager' : 'lazy'}
          decoding={priority ? 'sync' : 'async'}
          fetchPriority={priority ? 'high' : undefined}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover ${objectPositionClass} ${imgClassName}`}
        />
      ) : (
        <div
          role={alt ? 'img' : undefined}
          aria-label={alt || undefined}
          aria-hidden={alt ? undefined : true}
          className={`flex h-full w-full flex-col items-center justify-center bg-[#EEF6EC] text-center ${
            compactFallback ? 'gap-1 p-2' : 'gap-2 p-4'
          }`}
        >
          <FallbackIcon
            className={
              compactFallback
                ? 'h-6 w-6 text-[#4D7C0F] shrink-0'
                : 'h-8 w-8 text-[#4D7C0F] shrink-0'
            }
            strokeWidth={1.6}
            aria-hidden="true"
          />
          {!compactFallback && fallbackLabel && (
            <span className="font-display text-base font-bold text-[#14532D] leading-tight line-clamp-2">
              {fallbackLabel}
            </span>
          )}
        </div>
      )}

      {CornerIcon && (
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute ${cornerPosClass} flex h-9 w-9 items-center justify-center rounded-xl border shadow-sm ${cornerToneClass}`}
        >
          <CornerIcon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
        </span>
      )}
    </div>
  );
}
