import { apiClient, TEMP_USER_ID } from './api';

/**
 * Obtiene el inventario del usuario
 */
export async function getInventory(userId = TEMP_USER_ID) {
  return apiClient(`/inventory?userId=${userId}`);
}

/**
 * Procesa un recibo (OCR)
 * NOTA endpoint necesita ser modificado en el backend
 * para que devuelva los productos SIN guardar
 */
export async function processReceipt(
  rawText,
  userId = TEMP_USER_ID
) {
  const response = await apiClient('/process-receipt', {
    method: 'POST',
    body: JSON.stringify({ rawText, userId }),
  });

  // Transformar respuesta del backend al formato esperado
  return response.data.map((item) => ({
    name: item.name,
    category: item.category || 'General',
    quantity: item.quantity || 1,
    price: item.price,
    detected_expiry_date: item.expiry_date,
  }));
}

/**
 * Confirma y guarda productos después de verificación
 * NOTA endpoint NO EXISTE aún en el backend - Necesita ser creado
 */
export async function saveProducts(products) {
  try {
    const response = await apiClient('/inventory/bulk', {
      method: 'POST',
      body: JSON.stringify({ products }),
    });
    return response.data;
  } catch (error) {
    console.error('Endpoint /inventory/bulk no existe. Creando productos individualmente...');
    // Fallback uno por uno (ineficiente pero funcional)
    const created = [];
    for (const product of products) {
      const saved = await apiClient('/inventory', {
        method: 'POST',
        body: JSON.stringify(product),
      });
      created.push(saved);
    }
    return created;
  }
}

/**
 * Actualiza el estado de un producto
 * NOTA endpoint NO EXISTE aún en el backend - Necesita ser creado
 */
export async function updateProductStatus(
  productId,
  status
) {
  try {
    return await apiClient(`/inventory/${productId}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
  } catch (error) {
    console.error('Endpoint PATCH /inventory/:id no existe');
    throw new Error('Funcionalidad no disponible. Actualizar backend.');
  }
}

/**
 * Actualiza un producto completo
 * NOTA endpoint NO EXISTE aún en el backend - Necesita ser creado
 */
export async function updateProduct(
  productId,
  updates
) {
  try {
    return await apiClient(`/inventory/${productId}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
  } catch (error) {
    console.error('Endpoint PUT /inventory/:id no existe');
    throw new Error('Funcionalidad no disponible. Actualizar backend.');
  }
}

/**
 * Elimina un producto
 * NOTA endpoint NO EXISTE aún en el backend - Necesita ser creado
 */
export async function deleteProduct(productId) {
  try {
    await apiClient(`/inventory/${productId}`, {
      method: 'DELETE',
    });
  } catch (error) {
    console.error('Endpoint DELETE /inventory/:id no existe');
    throw new Error('Funcionalidad no disponible. Actualizar backend.');
  }
}
