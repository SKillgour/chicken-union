export default function CUMarquee() {
  const phrase = ['SIP', 'DIP', 'BITE'];
  const repeated = Array(8).fill(phrase).flat();

  return (
    <div className="cu-marquee-strip" aria-hidden="true">
      <div className="cu-marquee-track">
        {repeated.map((item, i) => (
          <span key={i} className="cu-marquee-item">
            {item}<span className="cu-marquee-dot"> ·</span>&nbsp;
          </span>
        ))}
        {repeated.map((item, i) => (
          <span key={`b-${i}`} className="cu-marquee-item">
            {item}<span className="cu-marquee-dot"> ·</span>&nbsp;
          </span>
        ))}
      </div>
    </div>
  );
}
