import Image from 'next/image';

const COUNT = 25;
const ids = Array.from({ length: COUNT }, (_, i) => String(i + 1).padStart(2, '0'));
const rowA = ids.slice(0, 13);
const rowB = ids.slice(13);

function Row({ items, reverse }) {
  const twice = [...items, ...items];
  return (
    <div className={`posters__row${reverse ? ' posters__row--rev' : ''}`}>
      <ul className="posters__track">
        {twice.map((id, i) => (
          <li key={`${id}-${i}`} aria-hidden={i >= items.length ? 'true' : undefined}>
            <Image src={`/images/posters/ep-poster-${id}.webp`} alt="" width={240} height={360} sizes="130px" unoptimized />
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Two slow rows of movie and series posters moving in opposite directions; pause on hover, still (and scrollable) under reduced motion. */
export default function PosterStrip() {
  return (
    <div className="posters" role="img" aria-label="A moving strip of movie and series posters from the on-demand library">
      <Row items={rowA} />
      <Row items={rowB} reverse />
    </div>
  );
}
