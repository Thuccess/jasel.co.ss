const paths = {
  book: 'M12 5v15M3 4h5a4 4 0 0 1 4 2 4 4 0 0 1 4-2h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3V4Z',
  chart: 'M4 20h16M6 16v-4m6 4V8m6 8V4',
  calendar: 'M4 5h16v16H4V5ZM8 3v4m8-4v4M4 10h16m-12 4h2m4 0h2m-8 3h2',
  megaphone: 'M3 10v5h4l11 5V5L7 10H3Zm4 5 2 6h3m9-12v7',
  clipboard: 'M9 5H5v16h14V5h-4M9 3h6v4H9V3Zm-1 9h8m-8 4h6',
  people:
    'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M16 3a4 4 0 0 1 0 8m6 10v-2a4 4 0 0 0-3-3.87M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  person: 'M20 21v-2a7 7 0 0 0-14 0v2M17 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
  screen: 'M3 4h18v13H3V4Zm5 17h8m-4-4v4',
  clock: 'M12 8v5l3 2M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
  document: 'M14 2H5v20h14V7l-5-5Zm0 0v6h5M8 12h8m-8 4h6',
  download: 'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
  arrowUpRight: 'M5 19 19 5M5 5h14v14',
  arrowRight: 'M4 12h16m-7-7 7 7-7 7',
  arrowDownRight: 'M5 5l14 14M5 19h14V5',
  menu: 'M5 8h14M5 16h14',
  close: 'm6 6 12 12M6 18 18 6',
  search: 'M20.5 20.5 16 16M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0Z',
  reset: 'M3 10a9 9 0 1 1 1.8 7.5M3 4v6h6',
  location:
    'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z',
  mail: 'M3 5h18v14H3V5Zm0 1 9 7 9-7',
  phone: 'M7 3H3v3c0 8.3 6.7 15 15 15h3v-4l-5-2-2 3a15 15 0 0 1-8-8l3-2-2-5Z',
  send: 'm3 3 19 9-19 9 4-9-4-9Zm4 9h15',
} as const;

export type IconName = keyof typeof paths;

/** Decorative icons accompany text; icon-only controls supply their own label. */
export function Icon({
  name,
  className = '',
}: {
  name: IconName;
  className?: string;
}) {
  return (
    <svg
      className={`ui-icon ${['arrowUpRight', 'arrowRight', 'arrowDownRight', 'download', 'send', 'reset'].includes(name) ? 'ui-icon-action' : ''} ${className}`}
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  );
}
