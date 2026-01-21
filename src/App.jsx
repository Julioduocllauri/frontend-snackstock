import { useState, useEffect } from 'react';
import MainLayout from '@/layouts/MainLayout';
import InventoryPage from '@/pages/InventoryPage';
import ScanPage from '@/pages/ScanPage';
import RecipesPage from '@/pages/RecipesPage';
import AnalyticsPage from '@/pages/AnalyticsPage';
import { useInventoryStore } from '@/context/inventoryStore';
import { MOCK_PRODUCTS } from '@/lib/mockData';

function App() {
  const [currentPage, setCurrentPage] = useState('inventory');
  const { products, setProducts } = useInventoryStore();

  // Cargar datos de ejemplo al iniciar
  useEffect(() => {
    setProducts(MOCK_PRODUCTS);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'inventory':
        return <InventoryPage />;
      case 'scan':
        return <ScanPage />;
      case 'recipes':
        return <RecipesPage />;
      case 'analytics':
        return <AnalyticsPage />;
      default:
        return <InventoryPage />;
    }
  };

  return (
    <MainLayout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </MainLayout>
  );
}

export default App;
