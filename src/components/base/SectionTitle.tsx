interface SectionTitleProps {
  children: string;
  highlight: string;
  suffix?: string;
  className?: string;
}

const SectionTitle = ({ children, highlight, suffix, className = "" }: SectionTitleProps) => (
  <h2 className={`text-h2 ${className}`}>
    {children} <span className="text-primary">{highlight}</span>
    {suffix}
  </h2>
);

export default SectionTitle;
