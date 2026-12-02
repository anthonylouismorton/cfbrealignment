import { useEffect, useState } from 'react';

// Starts false so server and first client render match, then syncs to the real
// viewport after mount and on every change.
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, [query]);

  return matches;
}

// Between sm and lg, landscape windows are too short for history below the map,
// so the right column switches to Legend / History tabs instead.
export const TABBED_SIDE_PANEL_QUERY = '(min-width: 640px) and (max-width: 1023.98px) and (orientation: landscape)';
