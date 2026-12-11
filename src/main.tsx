import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import { AppProvider } from './context/AppContext.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { ToastProvider } from './context/ToastContext.tsx';
import { DemoWorkspace } from './components/demo/DemoWorkspace.tsx';
import './index.css';

const root = createRoot(document.getElementById('root')!);
const isPublicDemo = new URLSearchParams(window.location.search).get('demo') === '1';

if (isPublicDemo) {
  // Public demo is intentionally isolated from Firebase auth and all live data writes.
  root.render(<DemoWorkspace />);
} else {
  root.render(
    <ThemeProvider>
      <ToastProvider>
        <AppProvider>
          <App />
        </AppProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
