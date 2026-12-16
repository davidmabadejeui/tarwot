type Props = {
  className?: string;
};

/**
 * Decorative collage used behind the search and notification panels.
 * Mirrors the abstract, layered artwork in the Figma desktop frames.
 */
export default function DiscoverArt({ className }: Props) {
  return (
    <div className={['discover-art', className ?? ''].filter(Boolean).join(' ')} aria-hidden="true">
      <span className="discover-art__tile discover-art__tile--a" />
      <span className="discover-art__tile discover-art__tile--b" />
      <span className="discover-art__tile discover-art__tile--c" />
      <span className="discover-art__tile discover-art__tile--d" />
      <span className="discover-art__tile discover-art__tile--e" />
      <span className="discover-art__tile discover-art__tile--f" />
      <span className="discover-art__tile discover-art__tile--g" />
      <span className="discover-art__tile discover-art__tile--h" />
      <span className="discover-art__tile discover-art__tile--i" />
      <span className="discover-art__glyph discover-art__glyph--aa">Aa</span>
      <span className="discover-art__glyph discover-art__glyph--num">01</span>
      <span className="discover-art__glyph discover-art__glyph--mark">✳</span>
    </div>
  );
}
