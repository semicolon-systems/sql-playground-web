# SQL Playground Web

React + Vite + Tailwind frontend for SQL Playground.

## Features

- Monaco Editor for SQL editing
- React Flow for query plan visualization
- Real-time explanations from API
- Query history with localStorage
- Dark mode support
- Responsive design

## Development

```bash
npm install
npm run dev
```

Visit http://localhost:5173

## Build

```bash
npm run build
npm run preview
```

## Structure

```
src/
  components/
    Editor.tsx          # Monaco editor integration
    PlanView.tsx        # React Flow visualization
    ExplainPanel.tsx    # Explanation display
    History.tsx         # Query history
  hooks/
    useExplain.ts       # API integration
  App.tsx
  main.tsx
```

## Configuration

Environment variables:

```bash
VITE_API_URL=http://localhost:3000
```

## Testing

```bash
npm test
npm run e2e
```

## License

MIT
