const paths = {
  arrowUpRight: <path d="M7 17 17 7M7 7h10v10" />,
  close: <path d="m6 6 12 12M6 18 18 6" />,
  workflow: <><rect x="8" y="2" width="8" height="5" rx="1" /><rect x="2" y="17" width="7" height="5" rx="1" /><rect x="15" y="17" width="7" height="5" rx="1" /><path d="M12 7v5M5.5 17v-5h13v5" /></>,
  layers: <path d="m12 3 10 5-10 5L2 8l10-5ZM2 12l10 5 10-5M2 16l10 5 10-5" />,
  shield: <><path d="m12 2 8 3v6c0 5-4 9-8 11-4-2-8-6-8-11V5l8-3Z" /><path d="m8 12 3 3 5-6" /></>,
  terminal: <><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m6 9 3 3-3 3M13 15h5" /></>,
  download: <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5" />,
  email: <><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m3 6 9 7 9-7" /></>,
  linkedin: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M7 10v7M7 7v.1M11 17v-7h3v1c1-2 4-1 4 2v4M11 11h3v6" /></>,
  github: <path d="M9 19c-4 1-4-2-6-2m13 5v-4c0-1-.2-2-1-2 4-.5 6-2 6-6 0-1-.5-3-1.5-4 .2-1 .2-2-.5-3-2 0-3 1-4 1a13 13 0 0 0-6 0c-1 0-2-1-4-1-.7 1-.7 2-.5 3C3.5 7 3 9 3 10c0 4 2 5.5 6 6-1 0-1 1-1 2v4" />,
  file: <><path d="M14 2H5v20h14V7l-5-5Z" /><path d="M14 2v6h5M8 12h8M8 16h6" /></>,
};

export default function Icon({ name }) {
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name] || paths.file}</svg>;
}
