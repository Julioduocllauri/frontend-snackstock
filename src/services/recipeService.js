import { apiClient } from './api';

/**
 * Genera una receta usando IA basada en un ingrediente
 */
export async function generateRecipe(ingredient) {
  const response = await apiClient('/generate-recipe', {
    method: 'POST',
    body: JSON.stringify({ ingredient }),
  });

  return response;
}

/**
 * Genera receta con múltiples ingredientes
 * NOTA backend actual solo soporta 1 ingrediente
 * Esto es una mejora futura
 */
export async function generateRecipeWithMultipleIngredients(ingredients) {
  // Por ahora usamos solo el primer ingrediente
  const mainIngredient = ingredients[0];
  
  return generateRecipe(mainIngredient);
}

