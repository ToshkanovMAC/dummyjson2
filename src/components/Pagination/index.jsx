import React, { useState } from "react";

const Pagination = ({ nextPage }) => {
  const [active, setActive] = useState(1);

  const pages = [1, 2, 3, 4, 5];

  const baseBtn =
    "h-10 min-w-10 px-3 grid place-items-center text-sm select-none " +
    "text-slate-300 hover:text-white hover:bg-white/5 active:bg-white/10";

  const activeBtn =
    "bg-blue-600/30 text-blue-300 shadow-[inset_0_0_0_1px_rgba(59,130,246,.35)]";

  const divider = "w-px h-10 bg-white/10";

  function handleClick(p) {
    setActive(p);
    if (typeof nextPage === "function") nextPage();
  }

  function handlePrev() {
    if (active === 1) return;
    setActive(active - 1);
    if (typeof nextPage === "function") nextPage();
  }

  function handleNext() {
    if (active === 5) return;
    setActive(active + 1);
    if (typeof nextPage === "function") nextPage();
  }

  return (
    <div className="w-fit mx-auto">
      <div className="flex items-center rounded-xl overflow-hidden bg-[#111827]/60 backdrop-blur border border-white/10 shadow-lg">
        <button
          className={`${baseBtn} disabled:opacity-40 disabled:pointer-events-none`}
          onClick={handlePrev}
          disabled={active === 1}
          type="button"
        >
          ‹
        </button>

        <span className={divider} />

        {pages.map((p, idx) => (
          <React.Fragment key={p}>
            <button
              className={`${baseBtn} ${p === active ? activeBtn : ""}`}
              onClick={() => handleClick(p)}
              type="button"
            >
              {p}
            </button>
            {idx !== pages.length - 1 && <span className={divider} />}
          </React.Fragment>
        ))}

        <span className={divider} />

        <button
          className={`${baseBtn} disabled:opacity-40 disabled:pointer-events-none`}
          onClick={handleNext}
          disabled={active === 5}
          type="button">
          ›
        </button>
      </div>
    </div>
  );
};

export default Pagination;