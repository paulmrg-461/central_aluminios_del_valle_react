import { Suspense, lazy } from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../design-system';
import { ToastProvider } from '../notifications/ToastProvider';
import { InventoryProvider } from '../modules/inventory';
import { ErrorBoundary } from './providers/ErrorBoundary';
import { TelemetryProvider } from './providers/TelemetryProvider';
import { AppRoutes } from './router/routes';

const ChatWidget = lazy(() =>
  import('../modules/chatbot').then((m) => ({ default: m.ChatWidget })),
);

const App = () => (
  <ErrorBoundary>
    <ThemeProvider>
      <TelemetryProvider>
        <ToastProvider>
          <InventoryProvider>
            <BrowserRouter>
              <AppRoutes />
              <Suspense fallback={null}>
                <ChatWidget />
              </Suspense>
            </BrowserRouter>
          </InventoryProvider>
        </ToastProvider>
      </TelemetryProvider>
    </ThemeProvider>
  </ErrorBoundary>
);

export default App;
