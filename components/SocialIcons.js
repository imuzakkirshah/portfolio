const ICONS = {
  facebook: (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M13.5 21v-7.6h2.6l.4-3h-3v-1.9c0-.87.24-1.46 1.5-1.46h1.6V4.3c-.28-.04-1.23-.12-2.34-.12-2.32 0-3.9 1.4-3.9 4v2.22H7.8v3h2.6V21h3.1z"/>
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none"/>
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M6.94 8.5a1.94 1.94 0 1 1 0-3.88 1.94 1.94 0 0 1 0 3.88zM5.1 20.5h3.68V10.1H5.1v10.4zM11.6 10.1h3.53v1.42h.05c.49-.93 1.7-1.9 3.5-1.9 3.74 0 4.43 2.46 4.43 5.66v5.22h-3.68v-4.63c0-1.1-.02-2.52-1.54-2.52-1.54 0-1.78 1.2-1.78 2.44v4.71H11.6V10.1z"/>
    </svg>
  ),
  medium: (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="1.7">
      <circle cx="7" cy="12" r="4"/>
      <ellipse cx="15.5" cy="12" rx="2.4" ry="4"/>
      <ellipse cx="20.3" cy="12" rx="0.9" ry="4"/>
    </svg>
  ),
  substack: (
    <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor">
      <path d="M4 4h16v2.6H4V4zm0 4.6h16v2.6H4V8.6zM4 13.2h16v2.6H4v-2.6zM4 17.8l8 4.2 8-4.2v-2.4l-8 4.2-8-4.2v2.4z"/>
    </svg>
  ),
  fiverr: (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
      <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="1.6"/>
      <text x="12" y="16" fontFamily="var(--font-label)" fontSize="9.5" fontWeight="600" textAnchor="middle">fi</text>
    </svg>
  ),
};

export default function SocialIcons({ id }) {
  return ICONS[id] || null;
}
