import typeColors from "../lib/typeColors";

export default function TypeBadge({ type }) {
  const colors = typeColors[type] || {
    bg: "bg-gray-400",
    text: "text-black",
  };

  return (
    <span
      className={`${colors.bg} ${colors.text} text-sm font-inter font-semibold px-2 py-0.5 rounded-full capitalize`}
    >
      {type}
    </span>
  );
}
