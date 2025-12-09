import type {TickerSnapshot} from "../types/price.ts";
import {TickerRow} from "./TickerRow.tsx";

export interface TickerListProps {
    tickers: string[],
    snapshots: TickerSnapshot[],
    selectedTicker: string,
    onSelectTicker: (t: string) => void
}
export const  TickerList = ( {
    tickers,
    snapshots,
    selectedTicker,
    onSelectTicker
}:TickerListProps) =>  {
    const snapshotsMap=  new Map(snapshots.map(s => [s.ticker, s]))
    return (
        <div className='ticker-list'>
            {tickers.map((ticker) => (
                <TickerRow
                    key={ticker}
                    ticker={ticker}
                    snapshot={snapshotsMap.get(ticker) ?? null}
                    isSelected={ticker === selectedTicker}
                    onClick={() => onSelectTicker(ticker)}
                />
            ))}
        </div>
    );
}
