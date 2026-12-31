const widths = [160, 480, 800];

/** The portrait at the size the screen needs. `sizes` says how wide it is shown. */
export function Portrait({ alt, sizes }: { alt: string; sizes: string }) {
  return (
    <picture>
      <source type="image/webp" sizes={sizes} srcSet={widths.map((width) => `/images/kabeer-chaturvedi-${width}.webp ${width}w`).join(", ")} />
      <img src="/images/kabeer-chaturvedi.jpg" alt={alt} width={800} height={800} loading="lazy" decoding="async" />
    </picture>
  );
}
