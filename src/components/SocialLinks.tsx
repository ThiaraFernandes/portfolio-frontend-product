import { socials } from "@/data/social";

const SocialLinks = () => (
  <ul className="flex gap-3">
    {socials.map(({ label, href, Icon }) => (
      <li key={href}>
        <a
          href={href}
          aria-label={label}
          {...(href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-input transition-colors duration-200 hover:border-primary hover:text-primary"
        >
          <Icon size={20} aria-hidden="true" />
        </a>
      </li>
    ))}
  </ul>
);

export default SocialLinks;
