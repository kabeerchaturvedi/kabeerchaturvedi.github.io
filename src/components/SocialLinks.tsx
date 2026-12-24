import { socials } from "@/content";
import { Icon } from "./Icon";

export function SocialLinks() {
  return (
    <ul className="socials">
      {socials.map(({ label, href, icon }) => (
        <li key={label}>
          <a href={href} target="_blank" rel="noopener" aria-label={label} data-label={label}>
            <Icon icon={icon} />
          </a>
        </li>
      ))}
    </ul>
  );
}
