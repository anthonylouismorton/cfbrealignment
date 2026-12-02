import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import Legend from './Legend';
import ConferenceHistory from './ConferenceHistory';

const TAB_BASE = 'flex-1 pb-1 sm:text-sm md:text-base font-semibold border-b-2 transition-colors';
const TAB_ACTIVE = 'text-white border-white';
const TAB_INACTIVE = 'text-gray-500 border-transparent hover:text-gray-300';

// Right-hand column. Normally just the Legend; when `tabbed` (narrow landscape
// windows) it holds Legend and History behind tabs, each getting the full map height.
function SidePanel({ tabbed }) {
  const [tab, setTab] = useState('legend');
  const option = useSelector((state) => state.optionsReducer);
  const { mapHeight } = useSelector((state) => state.layoutReducer);
  const { conferenceChanges } = useSelector((state) => state.conInfoReducer);

  const showLegend = !option.hideLegend;
  const showHistory = !option.hideHistory;

  // The map's width math (ReactMap) only reserves this column when the legend is
  // on, so with the legend hidden history stays at the bottom instead.
  if (!showLegend) return null;
  if (!tabbed || !showHistory) return <Legend />;

  return (
    <div className="w-full pl-2 pr-3 flex flex-col" style={{ height: mapHeight ? `${mapHeight}px` : 'auto' }}>
      <div role="tablist" className="flex shrink-0 mb-2">
        <button
          role="tab"
          aria-selected={tab === 'legend'}
          className={`${TAB_BASE} ${tab === 'legend' ? TAB_ACTIVE : TAB_INACTIVE}`}
          onClick={() => setTab('legend')}
        >
          Legend
        </button>
        <button
          role="tab"
          aria-selected={tab === 'history'}
          className={`${TAB_BASE} ${tab === 'history' ? TAB_ACTIVE : TAB_INACTIVE}`}
          onClick={() => setTab('history')}
        >
          History
          {conferenceChanges?.length > 0 && (
            <span className="ml-1 text-[10px] md:text-xs text-gray-400 tabular-nums">{conferenceChanges.length}</span>
          )}
        </button>
      </div>
      <div className="flex-1 min-h-0">
        {tab === 'legend' ? <Legend embedded /> : <ConferenceHistory embedded />}
      </div>
    </div>
  );
}

export default SidePanel;
