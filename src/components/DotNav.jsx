export default function DotNav({ pages, index, go }) {
  return (
    <div className="dots" role="presentation">
      <span className="dots__line" aria-hidden="true" />
      {pages.map(({ id, label, Icon }, i) => (
        <button
          key={id}
          type="button"
          className={`dot ${i === index ? "is-active" : ""}`}
          onClick={() => go(i)}
          aria-label={label}
          title={label}
        >
          <Icon size={14} />
        </button>
      ))}
    </div>
  );
}
