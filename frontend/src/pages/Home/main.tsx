/**
 * @page HomePage
 * @summary Home page with product catalog
 * @description Main page displaying product catalog with filters
 * @domain catalog
 * @type list-page
 * @category catalog
 *
 * @routing
 * - Path: /
 * - Params: none
 * - Query: { category?: string, minPrice?: number, maxPrice?: number }
 */
export const HomePage = () => {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Catálogo de Bolos</h1>
      <div className="text-center text-gray-600">
        <p>Página inicial em desenvolvimento</p>
      </div>
    </div>
  );
};

export default HomePage;
