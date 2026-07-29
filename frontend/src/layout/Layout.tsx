import type { ReactNode } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

interface LayoutProps {
  children: ReactNode;
  onSearch: (value: string) => void;
}

function Layout({ children, onSearch }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <Header onSearch={onSearch} />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export default Layout;