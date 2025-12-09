import type {TickerHistory, TickerSnapshot} from "../types/price.ts";
import { PriceChart } from "./PriceChart.tsx";
import { TickerList } from "./TickerList.tsx";

export interface TickerDashboardProps {
    tickers: string[]
    snapshots:TickerSnapshot[]
    historyByTicker: TickerHistory
    selectedTicker:string
    onSelectTicker: (t: string) => void
}


export const TickerDashboard = ({tickers, snapshots, historyByTicker, selectedTicker,onSelectTicker}: TickerDashboardProps) => {
    const selectedHistory = historyByTicker[selectedTicker] ?? []

    return  (
        <div className="ticker-dashboard">
            <TickerList tickers={tickers} snapshots={snapshots} selectedTicker={selectedTicker} onSelectTicker={onSelectTicker}/>
            <PriceChart ticker={selectedTicker} data={selectedHistory}/>
        </div>
    )
}