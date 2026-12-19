import React, { useEffect, useMemo, useState } from 'react';
import { BACKGROUND_WALL_ROWS, getWallPhoto } from '../../data/compactManifest';

interface MovingPhotoWallProps {
  paused: boolean;
}

function useIsMobileViewport(): boolean {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = () => setIsMobile(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  return isMobile;
}

export const MovingPhotoWall: React.FC<MovingPhotoWallProps> = ({ paused }) => {
  const isMobile = useIsMobileViewport();
  const [tabHidden, setTabHidden] = useState(false);

  useEffect(() => {
    const onVis = () => setTabHidden(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const rowsData = useMemo(
    () =>
      BACKGROUND_WALL_ROWS.map((row) => ({
        ...row,
        photos: row.photoIds.map((num) => getWallPhoto(num)),
      })),
    [],
  );

  const isPaused = paused || tabHidden;

  return (
    <div
      className="rn-wall-viewport"
      data-paused={isPaused ? 'true' : 'false'}
      data-testid="moving-photo-wall"
      aria-hidden="true"
    >
      <div className="rn-wall-tilt">
        {rowsData.map((row) => {
          const durationSec = isMobile ? row.mobileDurationSec : row.desktopDurationSec;
          return (
            <div key={row.id} className="rn-wall-row">
              <div
                className="rn-wall-track"
                data-dir={row.direction}
                style={{ '--row-dur': `${durationSec}s` } as React.CSSProperties}
              >
                {[0, 1].map((copyIdx) => (
                  <div key={copyIdx} className="rn-wall-set">
                    {row.photos.map((photo) => (
                      <div
                        key={`${row.id}-${copyIdx}-${photo.id}`}
                        className="rn-wall-tile"
                        style={{
                          aspectRatio: `${photo.w} / ${photo.h}`,
                        }}
                      >
                        <img
                          src={photo.thumbSrc}
                          alt=""
                          width={photo.w}
                          height={photo.h}
                          loading="eager"
                          decoding="async"
                          draggable={false}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
