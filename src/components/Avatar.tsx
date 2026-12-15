type Props = {
  src?: string;
  alt?: string;
  /** Diameter in pixels. */
  size?: number;
  className?: string;
};

/** Round profile avatar. */
export default function Avatar({ src, alt = '', size = 48, className }: Props) {
  const classes = ['tw-avatar', className ?? ''].filter(Boolean).join(' ');

  return (
    <span className={classes} style={{ width: size, height: size }}>
      {src ? <img src={src} alt={alt} /> : null}
    </span>
  );
}
