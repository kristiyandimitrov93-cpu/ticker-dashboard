
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";
import type {PricePoint} from "../types/price.ts";

interface PriceChartProps {
    ticker: string;
    data: PricePoint[];
}

export const  PriceChart = ({ ticker, data }: PriceChartProps)=>  {
    const formatted = data.map((p) => ({
        time: p.timestamp?.toLocaleTimeString(),
        price: p.price,
    }));


    return (
        <div className="chart-panel">
            <h3 className="chart-title">{ticker} — Live Price</h3>

            {formatted.length === 0 ? (
                <div className="chart-empty">Waiting for data…</div>
            ) : (
                <ResponsiveContainer width="100%" height={350}>
                    <LineChart data={formatted}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="time" />
                        <YAxis />
                        <Tooltip />
                        <Line type="monotone" dataKey="price" stroke="#4ade80" dot={false} />
                    </LineChart>
                </ResponsiveContainer>
            )}
        </div>
    );
}
