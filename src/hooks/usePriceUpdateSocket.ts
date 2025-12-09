import {useEffect, useRef, useState} from "react";
import type {PriceUpdateMessage, RawPriceMessage, TickerHistory, TickerSnapshot} from "../types/price.ts";

export default function usePriceUpdateSocked() {
    const [snapshots, setSnapshots] = useState<TickerSnapshot[]>([]);
    const [historyByTicker, setHistoryByTicker] = useState<TickerHistory>({});
    const [tickers, setTickers] = useState<string[]>([]);

    const websocketRef = useRef<WebSocket|null>(null);
    useEffect(() => {
        const websocket = new WebSocket(`ws://localhost:4000`);
        websocketRef.current = websocket
        websocket.onopen = () => {
            console.log("Websocket opened");
        }

        websocket.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                if(data.type === 'initial'){
                    const rawMessage: RawPriceMessage = data
                    const timestamp = new Date()
                    setTickers(Object.keys(rawMessage.prices))
                    setSnapshots(Object.entries(rawMessage.prices).map(([ticker,price]) => ({
                        ticker,
                        lastPrice:price,
                        updatedAt:timestamp
                    })))
                    return;
                }

                const updates: PriceUpdateMessage = data;
                setSnapshots(prev => {
                    const existingState = new Map(prev.map(s => [s.ticker, s]));

                    Object.entries(updates.marketUpdates).forEach(([ticker, update]) => {
                        const existing = existingState.get(ticker);
                        existingState.set(ticker, {
                            ticker,
                            lastPrice: update.price,
                            updatedAt:  new Date(update.timestamp),
                            changePct:
                                existing ? update.price - existing.lastPrice : 0
                        });
                    });

                    return Array.from(existingState.values());
                });

                setHistoryByTicker(prev => {
                    const currentHistoryByTicker = {...prev};

                    Object.entries(updates.marketUpdates).forEach(([ticker, update]) => {
                        const historyByTicker = currentHistoryByTicker[ticker] ?? [];
                        currentHistoryByTicker[ticker] = [...historyByTicker,  {...update,timestamp: new Date(update.timestamp)}];
                    });

                    return currentHistoryByTicker;
                });

            } catch (error) {
                console.error("WebSocket message error:", error);
            }
        };

        websocket.onclose = () => console.log("WS closed");

        return () => websocket.close();
    }, []);


    return {snapshots, historyByTicker,tickers}
}