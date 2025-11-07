import { useParams } from 'react-router-dom';

/**
 * @page ProductDetailPage
 * @summary Product detail page
 * @description Displays detailed information about a specific product
 * @domain catalog
 * @type detail-page
 * @category catalog
 *
 * @routing
 * - Path: /produto/:id
 * - Params: { id: string }
 */
export const ProductDetailPage = () => {
  const { id } = useParams<{ id: string }>();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Detalhes do Produto</h1>
      <div className="text-center text-gray-600">
        <p>Produto ID: {id}</p>
        <p>Página em desenvolvimento</p>
      </div>
    </div>
  );
};

export default ProductDetailPage;
