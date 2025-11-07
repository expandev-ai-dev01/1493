import { Outlet } from 'react-router-dom';
import { Header } from './_impl/Header';
import { Footer } from './_impl/Footer';

/**
 * @layout MainLayout
 * @summary Main application layout
 * @description Primary layout with header, content area, and footer
 * @domain core
 * @type layout-component
 * @category layout
 */
export const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
