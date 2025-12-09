import type {TickerSnapshot} from "../types/price.ts";

interface TickerRowProps {
    ticker: string;
    snapshot: TickerSnapshot | null;
    isSelected: boolean;
    onClick: () => void;
}

export const TickerRow = ({ ticker, snapshot, isSelected, onClick }: TickerRowProps) =>  {
    return (
        <button className={`ticker-row ${isSelected ? "selected" : ""}`}
            onClick={onClick}>
            <div  className='ticker-row-name'>{ticker}</div>
            <div className="ticker-row-info">
                <span>{snapshot?.lastPrice.toFixed(2) ?? "—"}</span>
                {snapshot && (
                    <span
                        className={
                             snapshot.changePct && snapshot.changePct >= 0
                                ? "ticker-row-change-pos"
                                : "ticker-row-change-neg"
                        }
                    >
        {snapshot.changePct?.toFixed(2)}
      </span>
                )}
            </div>
        </button>
    );
}
