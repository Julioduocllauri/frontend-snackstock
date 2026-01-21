

/**
 * Calcula analytics basado en productos
 * NOTA lógica podría moverse al backend en el futuro
 */
export function calculateAnalytics(
  products,
  period = 'month'
) {
  // Filtrar por período
  const now = new Date();
  const periodDays = period === 'week' ? 7 : period === 'month' ? 30 : 365;
  const startDate = new Date(now);
  startDate.setDate(startDate.getDate() - periodDays);

  const periodProducts = products.filter((p) => {
    const updatedAt = new Date(p.updated_at);
    return updatedAt >= startDate;
  });

  // Contadores por estado
  const active = periodProducts.filter((p) => p.status === 'ACTIVE').length;
  const consumed = periodProducts.filter((p) => p.status === 'CONSUMED').length;
  const wasted = periodProducts.filter((p) => p.status === 'WASTED').length;

  // Tasa de eficiencia
  const total = consumed + wasted;
  const efficiencyRate = total > 0 ? (consumed / total) * 100 : 0;

  // Dinero perdido
  const moneyWasted = periodProducts
    .filter((p) => p.status === 'WASTED' && p.price)
    .reduce((sum, p) => sum + (p.price || 0), 0);

  // Top consumidos
  const topConsumed = calculateTopProducts(
    periodProducts.filter((p) => p.status === 'CONSUMED'),
    5
  );

  // Top desperdiciados
  const topWasted = calculateTopProducts(
    periodProducts.filter((p) => p.status === 'WASTED'),
    5
  );

  // Timeline
  const timeline = calculateTimeline(periodProducts, periodDays);

  return {
    period,
    total_products: periodProducts.length,
    consumed,
    wasted,
    active,
    efficiency_rate: parseFloat(efficiencyRate.toFixed(2)),
    money_wasted: moneyWasted,
    top_consumed: topConsumed,
    top_wasted: topWasted,
    timeline,
  };
}

/**
 * Calcula top productos por frecuencia
 */
function calculateTopProducts(products, limit) {
  const counts = new Map();

  products.forEach((p) => {
    const existing = counts.get(p.name) || { category: p.category, count: 0, totalValue: 0 };
    counts.set(p.name, {
      category: p.category,
      count: existing.count + 1,
      totalValue: existing.totalValue + (p.price || 0),
    });
  });

  return Array.from(counts.entries())
    .map(([name, data]) => ({
      name,
      category: data.category,
      count: data.count,
      total_value: data.totalValue,
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

/**
 * Calcula datos de timeline para gráficos
 */
function calculateTimeline(products, days) {
  const timeline = [];
  const now = new Date();

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];

    const dayProducts = products.filter((p) => {
      const updatedAt = p.updated_at.split('T')[0];
      return updatedAt === dateStr;
    });

    timeline.push({
      date: dateStr,
      consumed: dayProducts.filter((p) => p.status === 'CONSUMED').length,
      wasted: dayProducts.filter((p) => p.status === 'WASTED').length,
      added: dayProducts.filter((p) => p.status === 'ACTIVE').length,
    });
  }

  return timeline;
}

