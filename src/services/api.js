/**
 * Configuración de la API
 */

// URL del backend - Cambiar en producción
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// ID de usuario temporal (en producción vendría de autenticación)
export const TEMP_USER_ID = import.meta.env.VITE_USER_ID || 'user-demo-123';

/**
 * Utilidad para hacer fetch con configuración base
 */
export async function apiClient(
  endpoint,
  options = {}
) {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Error desconocido' }));
      throw new Error(error.message || `HTTP Error ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Error de red');
  }
}
