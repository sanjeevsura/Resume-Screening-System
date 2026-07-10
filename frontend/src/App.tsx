import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import AppRoutes from './routes';
import { Toaster } from 'sonner';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background font-sans text-foreground">
        {/* We can add Navbar or Sidebar here in the future */}
        <main className="container mx-auto p-4">
          <AppRoutes />
        </main>
      </div>
      <Toaster position="bottom-right" theme="system" />
    </BrowserRouter>
  );
}

export default App;
