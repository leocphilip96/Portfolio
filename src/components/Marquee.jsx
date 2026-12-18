const MARQUEE_ITEMS = [
  'Python',
  'Django',
  'OpenCV',
  'Java',
  'JavaScript',
  'PostgreSQL',
  'MySQL',
  'Oracle',
  'Problem Solving',
  'Software Engineering',
];

export default function Marquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-wrap" aria-hidden="true">
      <div className="marquee-track">
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="marquee-item">
            <span>{item}</span>
            <span>✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
