# Portfolio Analyzer 📊

A modern, AI-powered financial portfolio analyzer built with Next.js. Track your investment holdings with real-time stock data and receive intelligent insights powered by Google's Gemini AI.

![Portfolio Analyzer](https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=for-the-badge&logo=typescript)
![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)

## ✨ Features

- **Real-Time Stock Data**: Fetch live stock prices and company information via Alpha Vantage API
- **AI-Powered Insights**: Get intelligent portfolio analysis using Google Gemini AI
- **Portfolio Tracking**: Add and manage your holdings with automatic P&L calculations
- **Visual Analytics**: Beautiful charts showing portfolio allocation and performance
- **Premium Dark Theme**: Modern, eye-catching design with smooth animations
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Alpha Vantage API key ([Get one for free](https://www.alphavantage.co/support/#api-key))
- Google AI API key ([Get one for free](https://aistudio.google.com/app/apikey))

### Installation

1. **Clone or navigate to the project directory**

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```

   Edit `.env.local` and add your API keys:
   ```env
   ALPHA_VANTAGE_API_KEY=your_alpha_vantage_key_here
   GOOGLE_AI_API_KEY=your_google_ai_key_here
   ```

4. **Run the development server:**
   ```bash
   npm run dev
   ```

5. **Open your browser:**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📖 How to Use

1. **Add Holdings**: Enter a stock symbol (e.g., `AAPL`), number of shares, and purchase price
2. **View Portfolio**: See your total portfolio value, gain/loss, and allocation
3. **Generate AI Insights**: Click "Generate Insights" to get AI-powered analysis including:
   - Portfolio composition analysis
   - Risk assessment
   - Performance evaluation
   - Diversification insights
   - Personalized recommendations

## 🛠️ Technology Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **UI Components**: React 19
- **Charts**: Recharts
- **Icons**: Lucide React
- **AI**: Google Generative AI (Gemini)
- **Stock Data**: Alpha Vantage API
- **Styling**: Vanilla CSS (CSS Modules)

## 📝 API Limitations

### Alpha Vantage (Free Tier)
- 25 requests per day (with free API key)
- 5 API requests per minute
- Use the demo API key for testing (limited to demo symbols)

### Google Gemini AI (Free Tier)
- Rate limits apply based on your API key tier
- Sufficient for personal use and demos

## 🎨 Design Features

- Premium dark theme with gradient accents
- Smooth animations and micro-interactions
- Glassmorphism effects on cards
- Responsive grid layouts
- Color-coded gains/losses
- Interactive charts and visualizations

## 📦 Project Structure

```
src/
├── app/
│   ├── api/
│   │   ├── portfolio/analyze/  # AI insights endpoint
│   │   └── stock/[symbol]/     # Stock data endpoint
│   ├── globals.css             # Global styles
│   ├── layout.tsx              # Root layout
│   └── page.tsx                # Main dashboard
├── components/
│   ├── AddHoldingForm.tsx      # Form to add stocks
│   ├── PortfolioSummary.tsx    # Portfolio metrics cards
│   ├── HoldingsTable.tsx       # Holdings table view
│   ├── AllocationChart.tsx     # Pie chart visualization
│   └── AIInsightsPanel.tsx     # AI analysis display
├── lib/
│   ├── alphaVantage.ts         # Alpha Vantage client
│   └── gemini.ts               # Google AI client
└── types/
    └── index.ts                # TypeScript types
```

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `ALPHA_VANTAGE_API_KEY` | Alpha Vantage API key for stock data | Yes |
| `GOOGLE_AI_API_KEY` | Google AI API key for insights | Yes |

## 🚧 Known Limitations

- Stock data is limited to symbols available via Alpha Vantage
- AI insights require an active Google AI API key
- Rate limits apply based on your API tier
- Historical data tracking not included in this version

## 🤝 Contributing

This is a demo project built as part of the 100 Day Challenge. Feel free to fork and customize!

## 📄 License

MIT License - feel free to use this project for learning and personal use.

## 🙏 Acknowledgments

- [Alpha Vantage](https://www.alphavantage.co/) for stock market data
- [Google AI](https://ai.google.dev/) for Gemini API
- [Recharts](https://recharts.org/) for beautiful charts
- [Lucide](https://lucide.dev/) for clean icons

---

Built with ❤️ using Next.js and AI
