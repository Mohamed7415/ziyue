export interface DetailData {
  text: string;
  source?: string;
  translation?: string;
  note?: string;
}

export function DetailSheet({ data, onClose }: { data: DetailData; onClose: () => void }) {
  return (
    <div className="sheet-mask" onClick={onClose}>
      <div className="sheet" onClick={(e) => e.stopPropagation()}>
        <div className="sheet-handle" />
        <p className="sheet-text">{data.text}</p>
        {data.source && <p className="sheet-source">—— {data.source}</p>}
        {data.translation && (
          <div className="sheet-block">
            <span className="sheet-label">白话</span>
            <p>{data.translation}</p>
          </div>
        )}
        {data.note && (
          <div className="sheet-block">
            <span className="sheet-label">注</span>
            <p>{data.note}</p>
          </div>
        )}
        <button className="sheet-close" onClick={onClose}>
          知之矣
        </button>
      </div>
    </div>
  );
}
