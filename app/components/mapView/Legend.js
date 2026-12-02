import React from 'react';
import { useSelector } from 'react-redux';
import '../../../Legend.css'

// `embedded`: rendered inside SidePanel's tabs, which supply the title, padding
// and height -- so drop ours and just scroll within the space given.
function Legend({ embedded = false }) {
  const { legendConferences } = useSelector(state => state.conInfoReducer);
  const { mapHeight } = useSelector((state)=> state.layoutReducer);

  const rows = (
    <>
      {legendConferences?.length > 0 &&
        <div className="flex items-center border-b border-gray-600 mb-1 pb-[2px] sm:text-[8px] md:text-[10px] lg:text-[11px] xl:text-[12px] 2xl:text-[14px] text-gray-400 uppercase tracking-wide">
          <span>Conference</span>
          <span className="ml-auto pl-1">Teams</span>
        </div>
      }
      {legendConferences &&
        legendConferences
          .slice()
          .sort((a, b) => a.abbreviation.localeCompare(b.abbreviation))
          .map((conference, index) => (
            <div key={index} className="legend-item flex items-center">
              <div
                className="legend-color sm:w-[12px] sm:h-[12px] md:w-[14px] md:h-[14px] lg:w-[18px] lg:h-[18px] xl:w-[20px] xl:h-[20px] 2xl:w-[24px] 2xl:h-[24px] mr-[2px] md:mr-1 2xl:mr-2"
                style={{ backgroundColor: conference.mapColor }}
              ></div>
              <p className="legend-label sm:text-[10px] md:text-[12px] lg:text-[14px] xl:text-[16px] 2xl:text-[18px] text-white">
                {conference.abbreviation}
              </p>
              <span
                className="ml-auto pl-1 sm:text-[8px] md:text-[10px] lg:text-[11px] xl:text-[12px] 2xl:text-[14px] text-gray-400 tabular-nums"
                title={`${conference.count} teams`}
              >
                {conference.count}
              </span>
            </div>
          ))
      }
    </>
  );

  if (embedded) {
    return <div className="legend-history-container h-full flex flex-col pb-3">{rows}</div>;
  }

  return (
    <div className='w-full pl-2 pr-3 xl:pl-3 xl:pr-4'>
      <div className="w-full flex flex-col pb-5" style={{height: mapHeight? `${mapHeight}px` : "auto"}}>
        <p className="sm:text-sm md:text-lg lg:text-lg xl:text-xl 2xl:text-2xl font-semibold pb-1 xl:pb-2 text-white text-center">Legend</p>
        {rows}
      </div>
    </div>
  );
}

export default Legend;
