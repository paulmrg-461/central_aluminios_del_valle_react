import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../design-system';
import { ToastProvider } from '../notifications/ToastProvider';
import { InventoryProvider } from '../modules/inventory';
import { ChatWidget } from '../modules/chatbot';
import { ErrorBoundary } from './providers/ErrorBoundary';
import { TelemetryProvider } from './providers/TelemetryProvider';
import { AppRoutes } from './router/routes';

const App = () => (
  <ErrorBoundary>
    <ThemeProvider>
      <TelemetryProvider>
        <ToastProvider>
          <InventoryProvider>
            <BrowserRouter>
              <AppRoutes />
              <ChatWidget />
            </BrowserRouter>
          </InventoryProvider>
        </ToastProvider>
      </TelemetryProvider>
    </ThemeProvider>
  </ErrorBoundary>
);

export default App;
