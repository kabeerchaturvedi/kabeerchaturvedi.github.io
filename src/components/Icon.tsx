import type { IconDefinition } from "@fortawesome/free-brands-svg-icons";

export function Icon({ icon }: { icon: IconDefinition }) {
  const [width, height, , , path] = icon.icon;
  return (
    <svg className="icon" viewBox={`0 0 ${width} ${height}`} aria-hidden="true">
      <path d={String(path)} fill="currentColor" />
    </svg>
  );
}
