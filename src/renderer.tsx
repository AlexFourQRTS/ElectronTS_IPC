import * as React from 'react'; // Изменили это
import { createRoot } from 'react-dom/client';
import { App } from './react/App';

const container = document.getElementById('root');
if (container) {
  const root = createRoot(container);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}