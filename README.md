#  Real-Time Market Dashboard

A modern real-time market dashboard built with **React** and **TypeScript**, featuring live WebSocket price streaming, automatic ticker discovery, a scrollable ticker list, and a responsive real-time chart using **Recharts**.

---

##  Table of Contents

- [Features](#-features)
- [Project Structure](#-project-structure)
- [Installation](#-installation)
- [Running the App](#️-running-the-app)
- [WebSocket Hook Details](#-websocket-hook-usepriceupdatesocket)
- [Backend Message Format](#-backend-message-format)
- [Configuration](#-configuration)
- [Future Improvements](#-future-improvements)
- [License](#-license)

---

##  Features

###  Live WebSocket Streaming

- Connects to a backend WebSocket at: `ws://localhost:4000`
- Supports two message types:
    - **Initial Payload**
      ```json
      {
        "type": "initial",
        "prices": {
          "AAPL": 182.55,
          "MSFT": 403.11
        }
      }
      ```
    - **Update Payload**
      ```json
      {
        "marketUpdates": {
          "AAPL": { "timestamp": 1710000100000, "price": 183.12 },
          "MSFT": { "timestamp": 1710000103000, "price": 404.01 }
        }
      }
      ```
- Automatically discovers tickers (no hardcoding required)
- UI updates instantly as prices stream in

###  Scrollable Ticker List

- Displays all tickers received from the backend
- Shows last price and optional price change
- Scrolls independently from the chart and main layout
- Clicking a ticker updates the chart panel

###  Real-Time Price Chart

- Built with **Recharts**
- Smooth and responsive line chart
- Updates in real time as data arrives
- Converts numeric timestamps into readable labels
- Displays historical price series for the selected ticker

###  Modern UI & Layout

- Clean light theme
- Full-screen, responsive two-column layout:
    - Left: scrollable ticker list
    - Right: fixed chart panel
- Layout prevents overflow/white gaps – only ticker list scrolls

---

## Project Structure

- src

  - hooks
    - usePriceUpdateSocket.ts  - connection to the Websocket
  
  - components
    - Dashboard.tsx - page container 
    - TickerDashboard.tsx - layout wrapper
    - TickerList.tsx  - list of tickers 
    - TickerRow.tsx - individual ticker 
    - PriceChart.tsx - chart component
  - types
    - price.ts - shared types and interfaces

  - App.css - all the css 
  - App.tsx - application entry point


---

##  Installation

```bash
npm install
```

## Running the App

Start the development server:
```bash
npm run dev
```


Note: Ensure your backend WebSocket server is running at:

`ws://localhost:4000`

To change this URL, modify the file:

`src/hooks/usePriceUpdateSocket.ts`

##  WebSocket Hook: usePriceUpdateSocket

This custom React hook:

- Opens and manages the WebSocket connection

- Handles initial and update messages

- Maintains the following state:

  - tickers: string[] – discovered tickers
  - snapshots: TickerSnapshot[] – latest prices
  -  historyByTicker: Record<string, PricePoint[]> – timestamped history

### Hook Return Shape
 ```json
{
   tickers: string[];
   snapshots: TickerSnapshot[];
   historyByTicker: Record<string, PricePoint[]>;
}
```


Converts timestamps into JS Date objects

Avoids stale state with functional updates


### Future Improvements

- Dark mode toggle

- Watchlist / favorites

- WebSocket reconnection with exponential backoff
 - Global state management (e.g. Redux)
- Unit and integration tests
