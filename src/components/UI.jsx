const paths = {
  home: "M3 10L12 3 21 10V21H15V14H9V21H3Z",
  user: "M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21a8 7 0 0 1 16 0",
  layers: "M2 7L12 2 22 7 12 12Z M2 12L12 17 22 12 M2 17L12 22 22 17",
  folder: "M2 5H9L12 8H22V20H2Z",
  award: "M19 9a7 7 0 1 1-14 0 7 7 0 0 1 14 0M8 15L7 22 12 19 17 22 16 15",
  sun: "M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 2V4M12 20V22M2 12H4M20 12H22M5 5L6 6M18 18L19 19M5 19L6 18M18 6L19 5",
  out: "M5 19L19 5M6 5H19V18",
  arrow: "M3 12H21M14 5L21 12 14 19",
  down: "M12 3V15M6 9L12 15 18 9M3 15V21H21V15",
  pin: "M20 10Q20 15 12 22Q4 15 4 10A8 8 0 0 1 20 10M15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0",
  in: "M3 3H21V21H3Z M7 11V17M7 7V7.4M11 11V17M11 14C11 10 17 9 17 14V17",
  mail: "M2 5H22V19H2Z M2 6L12 13 22 6",
  0: "M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0v12a8 3 0 1 0 16 0V6M4 12a8 3 0 1 0 16 0",
  1: "M3 21h18M5 17v-5h3v5zm6 0V7h3v10zm6 0V3h3v14z",
  2: "M3 4h18v16H3zM3 9h18M3 14h18M10 9v11M16 9v11",
  3: "M9 3h6v5H9zM2 16h7v5H2zm13 0h7v5h-7zM12 8v4m-7 4v-4h14v4",
  4: "M8 6l-6 6 6 6m8-12 6 6-6 6M14 3l-4 18",
  5: "M3 7h18v14H3zM8 7V3h8v4M3 12q9 4 18 0M12 12v4",
  6: "M2 9l10-5 10 5-10 5zM6 11v6q6 5 12 0v-6M22 9v8",
  7: "M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M2 12h20M12 2Q3 12 12 22Q21 12 12 2",
  8: "M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3",
  moon: "M21 14A10 10 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z",
};
export function Icon({ name }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d={paths[name]} />
    </svg>
  );
}
export function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </div>
  );
}
export function List({ items }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
export function Zoom({ file, alt, t, expand }) {
  return (
    <button
      className="zoom"
      aria-label={t("Ampliar", "Enlarge") + " · " + alt}
      onClick={() => expand(file, alt)}
    >
      <img src={import.meta.env.BASE_URL + "assets/" + file} alt={alt} />
    </button>
  );
}
