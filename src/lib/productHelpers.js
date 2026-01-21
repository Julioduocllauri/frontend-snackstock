/**
 * Mapa de días de duración estimada por categoría
 */
const SHELF_LIFE_MAP = {
  'Lácteos': 7,
  'Carnes': 3,
  'Frutas': 5,
  'Verduras': 7,
  'Conservas': 365,
  'Panadería': 5,
  'Bebidas': 90,
  'Snacks': 30,
  'Congelados': 90,
  'General': 7,
};

/**
 * Estima la fecha de vencimiento basada en categoría y fecha de compra
 */
export function estimateShelfLife(
  category,
  purchaseDate = new Date().toISOString()
) {
  const days = SHELF_LIFE_MAP[category] || SHELF_LIFE_MAP['General'];
  const purchase = new Date(purchaseDate);
  const expiry = new Date(purchase);
  expiry.setDate(expiry.getDate() + days);
  return expiry.toISOString();
}

/**
 * Calcula días restantes hasta vencimiento
 */
export function calculateDaysLeft(expiryDate) {
  const now = new Date();
  const expiry = new Date(expiryDate);
  const diffTime = expiry.getTime() - now.getTime();
  return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
}

/**
 * Determina el nivel de alerta según días restantes
 */
export function getAlertLevel(daysLeft) {
  if (daysLeft < 0) return 'critical'; // Ya venció
  if (daysLeft <= 2) return 'critical'; // Vence en 2 días o menos
  if (daysLeft <= 5) return 'warning'; // Vence en 5 días o menos
  return 'good'; // Más de 5 días
}

/**
 * Calcula porcentaje de salud del producto (para barra de progreso)
 */
export function calculateHealthPercentage(daysLeft, totalDays) {
  if (daysLeft < 0) return 0;
  if (totalDays <= 0) return 100;
  const percentage = (daysLeft / totalDays) * 100;
  return Math.min(Math.max(percentage, 0), 100);
}

/**
 * Enriquece un producto con datos calculados para la UI
 */
export function enrichProduct(product) {
  const daysLeft = calculateDaysLeft(product.confirmed_expiry_date);
  const alertLevel = getAlertLevel(daysLeft);
  
  // Calcular días totales de vida útil
  const purchase = new Date(product.purchase_date);
  const expiry = new Date(product.confirmed_expiry_date);
  const totalDays = Math.ceil((expiry.getTime() - purchase.getTime()) / (1000 * 60 * 60 * 24));
  
  const healthPercentage = calculateHealthPercentage(daysLeft, totalDays);

  return {
    ...product,
    days_left: daysLeft,
    alert_level: alertLevel,
    health_percentage: healthPercentage,
  };
}

/**
 * Convierte categoría detectada por OCR a categoría válida
 */
export function normalizeCategory(rawCategory) {
  const normalized = rawCategory.toLowerCase().trim();
  
  if (normalized.includes('lech') || normalized.includes('yogu') || normalized.includes('ques')) {
    return 'Lácteos';
  }
  if (normalized.includes('carn') || normalized.includes('poll') || normalized.includes('pesc')) {
    return 'Carnes';
  }
  if (normalized.includes('frut') || normalized.includes('manza') || normalized.includes('plata')) {
    return 'Frutas';
  }
  if (normalized.includes('verd') || normalized.includes('lechuga') || normalized.includes('tomate')) {
    return 'Verduras';
  }
  if (normalized.includes('lata') || normalized.includes('conserv') || normalized.includes('envas')) {
    return 'Conservas';
  }
  if (normalized.includes('pan') || normalized.includes('galleta')) {
    return 'Panadería';
  }
  if (normalized.includes('bebida') || normalized.includes('jugo') || normalized.includes('agua')) {
    return 'Bebidas';
  }
  if (normalized.includes('snack') || normalized.includes('dulce') || normalized.includes('chocolate')) {
    return 'Snacks';
  }
  if (normalized.includes('congel') || normalized.includes('helado')) {
    return 'Congelados';
  }
  
  return 'General';
}

/**
 * Formatea fecha para mostrar en UI
 */
export function formatDate(dateString) {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('es-CL', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

/**
 * Formatea dinero en pesos chilenos
 */
export function formatCurrency(amount) {
  return new Intl.NumberFormat('es-CL', {
    style: 'currency',
    currency: 'CLP',
  }).format(amount);
}
