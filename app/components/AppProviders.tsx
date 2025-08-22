// components/AppProviders.tsx
import { Provider } from 'react-redux';
import { ThemeProvider } from 'next-themes';
import { store } from '../store';
import { SidebarProvider } from './ui/sidebar';
import AppSidebar from './ui/AppSidebar';
import Navbar from './Navbar';
import LoginPage from '../login/page';

interface Props {
  children: React.ReactNode;
  isLoggedIn: boolean;
  defaultOpen?: boolean;
}

export default function AppProviders({ children, isLoggedIn, defaultOpen }: Props) {
  return (
    <Provider store={store} >
      <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        {isLoggedIn ? (
          <SidebarProvider defaultOpen={defaultOpen}>
            <AppSidebar />
            <main className="w-full">
              <Navbar />
              <div className="px-4">{children}</div>
            </main>
          </SidebarProvider>
        ) : (
          <SidebarProvider defaultOpen={defaultOpen}>
            <main className="w-full">
              <LoginPage />
            </main>
          </SidebarProvider>
        )}
      </ThemeProvider>
    </Provider>
  );
}
