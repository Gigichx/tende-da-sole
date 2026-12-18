export default function Link({ children, href, className, ...props }) {
  return (
    <a href={href} className={className} {...props}>
      {children}
    </a>
  );
}
