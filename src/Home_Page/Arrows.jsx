function Arrows({ sliderRef, className = "" }) {
  const slide = (direction) => {
    const slider = sliderRef.current;
    if (!slider || !slider.firstElementChild) return;

    const gap = parseFloat(getComputedStyle(slider).columnGap) || 0;
    const step = slider.firstElementChild.getBoundingClientRect().width + gap;

    slider.scrollBy({ left: direction * step, behavior: "smooth" });
  };

  return (
    <div className={`arrows ${className}`}>
      {[-1, 1].map((direction) => (
        <button
          key={direction}
          type="button"
          className="arrow"
          onClick={() => slide(direction)}
          aria-label={direction < 0 ? "Previous" : "Next"}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
          >
            <path d={direction < 0 ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
          </svg>
        </button>
      ))}
    </div>
  );
}

export default Arrows;
