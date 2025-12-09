import usePriceUpdateSocked from "../hooks/usePriceUpdateSocket.ts";
import {useEffect, useState} from "react";
import {TickerDashboard} from "./TickerDashboard.tsx";


export const Dashboard = ()=> {
    const {tickers, snapshots, historyByTicker} = usePriceUpdateSocked()
    const [selectedTicker, setSelectedTicker] = useState<string |null>(null)

    useEffect(() => {
        if(!selectedTicker && tickers.length > 0){
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setSelectedTicker(tickers[0])
        }
    },[selectedTicker, tickers])

    if (!selectedTicker) {
        return <div style={{ padding: 20 }}>Loading market data…</div>;
    }

    return (
        <div className='dashboard-container'>
             <TickerDashboard tickers={tickers} snapshots={snapshots} historyByTicker={historyByTicker} selectedTicker={selectedTicker} onSelectTicker={setSelectedTicker}/>

        </div>)
        }