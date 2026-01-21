import { useInventoryStore } from '@/context/inventoryStore';
import { Card, CardHeader, CardTitle, CardContent, Button, Badge, Progress } from '@/components/ui';
import { Trash2, CheckCircle } from 'lucide-react';
import { formatDate } from '@/lib/productHelpers';

export default function InventoryPage() {
  const { getActiveProducts, changeProductStatus } = useInventoryStore();
  const products = getActiveProducts();

  const handleConsume = (id) => {
    changeProductStatus(id, 'CONSUMED');
  };

  const handleWaste = (id) => {
    changeProductStatus(id, 'WASTED');
  };

  const getAlertColor = (level) => {
    switch (level) {
      case 'critical':
        return 'bg-red-500';
      case 'warning':
        return 'bg-yellow-500';
      default:
        return 'bg-green-500';
    }
  };

  if (products.length === 0) {
    return (
      <div className="max-w-4xl mx-auto p-6">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-muted-foreground">No hay productos en tu inventario</p>
            <p className="text-sm text-muted-foreground mt-2">
              Escanea una boleta para empezar
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Mi Despensa</h1>
        <p className="text-muted-foreground">{products.length} productos activos</p>
      </div>

      <div className="space-y-3">
        {products.map((product) => (
          <Card key={product.id}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-lg">{product.name}</h3>
                    <Badge variant={product.alert_level === 'critical' ? 'destructive' : product.alert_level === 'warning' ? 'warning' : 'success'}>
                      {product.days_left < 0 ? 'Vencido' : `${product.days_left} días`}
                    </Badge>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span>{product.category}</span>
                    <span>•</span>
                    <span>Cantidad: {product.quantity}</span>
                    <span>•</span>
                    <span>Vence: {formatDate(product.confirmed_expiry_date)}</span>
                  </div>

                  {/* Barra de salud */}
                  <div className="space-y-1">
                    <Progress 
                      value={product.health_percentage} 
                      className="h-2"
                      indicatorClassName={getAlertColor(product.alert_level)}
                    />
                    <p className="text-xs text-muted-foreground">
                      Vida útil restante: {Math.round(product.health_percentage)}%
                    </p>
                  </div>
                </div>

                {/* Acciones */}
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleConsume(product.id)}
                  >
                    <CheckCircle className="w-4 h-4 mr-1" />
                    Consumir
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleWaste(product.id)}
                  >
                    <Trash2 className="w-4 h-4 mr-1" />
                    Desechar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
