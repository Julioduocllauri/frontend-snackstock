import { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui';
import { useInventoryStore } from '@/context/inventoryStore';
import { calculateAnalytics } from '@/services/analyticsService';
import { formatCurrency } from '@/lib/productHelpers';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#22c55e', '#eab308', '#ef4444'];

export default function AnalyticsPage() {
  const { products } = useInventoryStore();
  
  console.log('=== ANALYTICS DEBUG ===');
  console.log('Productos totales:', products?.length);
  console.log('Productos:', products);
  
  if (!products || products.length === 0) {
    return (
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Estadísticas</h1>
          <p className="text-muted-foreground">No hay productos para mostrar</p>
        </div>
      </div>
    );
  }
  
  let analytics;
  try {
    analytics = calculateAnalytics(products, 'month');
    console.log('Analytics calculado:', analytics);
  } catch (error) {
    console.error('Error calculando analytics:', error);
    return (
      <div className="max-w-6xl mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold">Estadísticas</h1>
          <p className="text-red-500">Error: {error.message}</p>
        </div>
      </div>
    );
  }

  const pieData = [
    { name: 'Activos', value: analytics?.active || 0, color: '#22c55e' },
    { name: 'Consumidos', value: analytics?.consumed || 0, color: '#3b82f6' },
    { name: 'Desperdiciados', value: analytics?.wasted || 0, color: '#ef4444' },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Estadísticas</h1>
        <p className="text-muted-foreground">Análisis de tu despensa - Últimos 30 días</p>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Productos
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold">{analytics?.total_products || 0}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Eficiencia
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-green-600">
              {analytics?.efficiency_rate || 0}%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Desperdiciados
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">{analytics?.wasted || 0}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Dinero Perdido
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-red-600">
              {formatCurrency(analytics?.money_wasted || 0)}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Distribución de Productos</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top 5 - Más Consumidos</CardTitle>
          </CardHeader>
          <CardContent>
            {!analytics?.top_consumed || analytics.top_consumed.length === 0 ? (
              <p className="text-muted-foreground text-center py-8">
                Sin datos aún
              </p>
            ) : (
              <div className="space-y-3">
                {analytics.top_consumed.map((item, i) => (
                  <div key={i} className="flex justify-between items-center">
                    <span className="font-medium">{item.name}</span>
                    <span className="text-sm text-muted-foreground">
                      {item.count} veces
                    </span>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Top Desperdiciados */}
      {analytics?.top_wasted && analytics.top_wasted.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-red-600">⚠️ Top 5 - Más Desperdiciados</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {analytics.top_wasted.map((item, i) => (
                <div key={i} className="flex justify-between items-center">
                  <span className="font-medium">{item.name}</span>
                  <div className="text-right">
                    <span className="text-sm text-red-600 font-semibold">
                      {item.count} veces
                    </span>
                    {item.total_value && (
                      <p className="text-xs text-muted-foreground">
                        {formatCurrency(item.total_value)} perdidos
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
