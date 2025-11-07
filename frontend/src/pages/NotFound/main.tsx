import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

/**
 * @page NotFoundPage
 * @summary 404 error page
 * @description Displayed when route is not found
 * @domain core
 * @type error-page
 * @category navigation
 */
export const NotFoundPage = () => {
  return (
    <div className="container mx-auto px-4 py-16">
      <div className="flex flex-col items-center justify-center text-center">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">Página não encontrada</h2>
        <p className="text-gray-600 mb-8">A página que você está procurando não existe.</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-white rounded-md hover:bg-primary/90 transition-colors"
        >
          <Home className="h-5 w-5" />
          Voltar para o início
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
