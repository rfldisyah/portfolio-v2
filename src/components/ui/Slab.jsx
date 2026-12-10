/**
 * CSS 3D perspective slab displaying a project screenshot or portrait.
 * Uses only transform/opacity/box-shadow for 60fps compositing.
 */
export default function Slab({
  image,
  alt = '',
  color = '#2B3330',
  label,
  isPortrait = false,
  className = '',
  style = {},
  onClick,
}) {
  return (
    <div
      onClick={onClick}
      className={
        'slab-wrapper relative select-none ' +
        (onClick ? 'cursor-pointer ' : '') +
        className
      }
      style={style}
      data-cursor={onClick ? 'view' : undefined}
    >
      <div
        className="relative aspect-[16/10] w-full rounded-[26px] md:rounded-[34px] transition-transform duration-500 ease-[var(--ease-out-expo)]"
        style={{
          transform: 'perspective(1200px) rotateX(56deg) rotateZ(-12deg)',
          transformStyle: 'preserve-3d',
          boxShadow: '0 40px 60px -30px rgba(0, 0, 0, 0.28)',
        }}
      >
        {/* Thickness edge */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[26px] md:rounded-[34px]"
          style={{
            backgroundColor: color,
            filter: 'brightness(0.68)',
            transform: 'translateZ(-12px)',
          }}
        />

        {/* Top face */}
        <div
          className="relative h-full w-full overflow-hidden rounded-[26px] md:rounded-[34px] border border-black/10 dark:border-white/10"
          style={{ backgroundColor: color }}
        >
          {image ? (
            <img
              src={image}
              alt={alt}
              loading="eager"
              className={
                'h-full w-full object-cover ' +
                (isPortrait ? 'grayscale contrast-110 object-top' : '')
              }
            />
          ) : (
            <div
              className="h-full w-full"
              style={{
                background: `linear-gradient(135deg, ${color}, rgba(0,0,0,0.35))`,
              }}
            />
          )}

          {label && (
            <span className="text-meta-mono absolute bottom-3 left-4 bg-[var(--bg)]/85 px-2 py-0.5 text-[10px] text-[var(--ink)] backdrop-blur-xs">
              {label}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
