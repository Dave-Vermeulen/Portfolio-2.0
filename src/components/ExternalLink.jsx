/**
 * The one way to link off-site: http(s) links open in a new tab with
 * `noopener noreferrer` (no tab-nabbing, no referrer leak); mailto:/tel:
 * stay in the same tab. A test fails on raw `target="_blank"` elsewhere.
 * @param {React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }} props
 */
export default function ExternalLink({ href, children, ...rest }) {
  const web = /^https?:/i.test(href);
  return (
    <a href={href} {...(web ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...rest}>
      {children}
    </a>
  );
}
