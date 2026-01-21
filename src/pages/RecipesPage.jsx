import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button, Badge } from '@/components/ui';
import { ChefHat, Loader2, Sparkles, Clock, TrendingUp } from 'lucide-react';
import { useInventoryStore } from '@/context/inventoryStore';

const RECIPE_SUGGESTIONS = [
  {
    id: 1,
    title: 'Pollo al Limón con Verduras Salteadas',
    ingredients: ['Pechuga de Pollo', 'Limones', 'Brócoli', 'Zanahoria', 'Ajo', 'Aceite'],
    time: '35 min',
    difficulty: 'Fácil',
    instructions: [
      'Marinar el pollo con jugo de limón, ajo picado y aceite por 15 minutos',
      'Cortar el brócoli y zanahorias en trozos medianos',
      'Calentar aceite en un wok o sartén grande',
      'Cocinar el pollo marinado 6-7 minutos por lado hasta dorar',
      'Saltear las verduras con un poco de ajo durante 5 minutos',
      'Servir el pollo sobre las verduras salteadas con rodajas de limón'
    ],
    color: 'from-yellow-500 to-orange-500'
  },
  {
    id: 2,
    title: 'Ensalada Completa Chilena',
    ingredients: ['Tomates', 'Lechuga', 'Palta', 'Huevos', 'Cebolla'],
    time: '15 min',
    difficulty: 'Muy Fácil',
    instructions: [
      'Hervir los huevos durante 10 minutos, enfriar y pelar',
      'Picar tomates en rodajas y lechuga en tiras finas',
      'Cortar la palta en láminas y la cebolla en aros finos',
      'Armar la ensalada intercalando capas de ingredientes',
      'Condimentar con aceite de oliva, vinagre, sal y pimienta',
      'Decorar con los huevos duros cortados en mitades'
    ],
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 3,
    title: 'Sándwich Gourmet de Pavo y Palta',
    ingredients: ['Jamón de Pavo', 'Lechuga', 'Tomates', 'Palta', 'Queso Mantecoso', 'Mayonesa', 'Pan'],
    time: '10 min',
    difficulty: 'Muy Fácil',
    instructions: [
      'Tostar ligeramente el pan hallulla o marraqueta',
      'Untar una capa de mayonesa en ambas mitades',
      'Machacar la palta y distribuir sobre el pan',
      'Agregar lonchas de jamón de pavo y queso',
      'Añadir rodajas de tomate y hojas de lechuga fresca',
      'Cerrar el sándwich, cortar en diagonal y servir'
    ],
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 4,
    title: 'Batido Energético Verde',
    ingredients: ['Manzanas', 'Plátanos', 'Espinacas', 'Yogurt', 'Leche'],
    time: '5 min',
    difficulty: 'Muy Fácil',
    instructions: [
      'Lavar bien las espinacas y las frutas',
      'Pelar y cortar las manzanas y plátanos en trozos',
      'Agregar todos los ingredientes a la licuadora',
      'Licuar a máxima velocidad hasta obtener consistencia suave',
      'Servir inmediatamente, opcionalmente con hielo'
    ],
    color: 'from-pink-500 to-rose-500'
  },
  {
    id: 5,
    title: 'Pasta Primavera con Vegetales',
    ingredients: ['Fideos', 'Tomates', 'Pimentón', 'Cebolla', 'Ajo', 'Aceite', 'Queso'],
    time: '25 min',
    difficulty: 'Fácil',
    instructions: [
      'Cocinar los fideos según instrucciones del paquete',
      'Picar tomates, pimentón, cebolla y ajo finamente',
      'Saltear el ajo y cebolla en aceite hasta dorar',
      'Agregar pimentón y tomates, cocinar por 8 minutos',
      'Mezclar la pasta cocida con las verduras',
      'Servir con queso rallado por encima'
    ],
    color: 'from-red-500 to-orange-500'
  },
  {
    id: 6,
    title: 'Arroz Primavera con Huevo',
    ingredients: ['Arroz', 'Huevos', 'Zanahoria', 'Arvejas', 'Cebolla', 'Ajo', 'Salsa de Soja'],
    time: '30 min',
    difficulty: 'Media',
    instructions: [
      'Cocinar el arroz y dejarlo enfriar (idealmente del día anterior)',
      'Picar cebolla, ajo y zanahoria en cubitos pequeños',
      'Batir los huevos y hacer una tortilla, cortarla en tiras',
      'Saltear las verduras en aceite caliente',
      'Agregar el arroz y mezclar bien, subir el fuego',
      'Añadir las arvejas, tiras de huevo y salsa de soja al gusto'
    ],
    color: 'from-amber-500 to-yellow-500'
  },
  {
    id: 7,
    title: 'Ensalada Mediterránea de Atún',
    ingredients: ['Atún', 'Tomates', 'Pepinos', 'Cebolla', 'Lechuga', 'Limones', 'Aceite'],
    time: '12 min',
    difficulty: 'Muy Fácil',
    instructions: [
      'Escurrir bien el atún en lata',
      'Picar tomates, pepinos y cebolla en cubos',
      'Cortar la lechuga en tiras',
      'Mezclar todos los ingredientes en un bowl',
      'Aliñar con jugo de limón, aceite de oliva, sal y pimienta',
      'Dejar reposar 5 minutos antes de servir'
    ],
    color: 'from-cyan-500 to-blue-500'
  },
  {
    id: 8,
    title: 'Tortilla de Papas Española',
    ingredients: ['Papas', 'Huevos', 'Cebolla', 'Aceite'],
    time: '40 min',
    difficulty: 'Media',
    instructions: [
      'Pelar y cortar las papas en rodajas finas',
      'Picar la cebolla en juliana',
      'Freír las papas y cebolla en abundante aceite hasta suavizar',
      'Batir los huevos en un bowl grande',
      'Escurrir y mezclar las papas con los huevos batidos',
      'Cocinar la mezcla en una sartén a fuego medio, dando vuelta para dorar ambos lados'
    ],
    color: 'from-yellow-500 to-amber-600'
  },
  {
    id: 9,
    title: 'Salteado Oriental de Pollo',
    ingredients: ['Pechuga de Pollo', 'Pimentón', 'Cebolla', 'Champiñones', 'Ajo', 'Jengibre', 'Salsa de Soja'],
    time: '25 min',
    difficulty: 'Media',
    instructions: [
      'Cortar el pollo en tiras finas',
      'Picar todas las verduras en juliana',
      'Calentar un wok o sartén grande con aceite',
      'Saltear el pollo hasta que esté dorado, reservar',
      'Saltear las verduras con ajo y jengibre a fuego alto',
      'Volver a agregar el pollo, añadir salsa de soja y cocinar 2 minutos más'
    ],
    color: 'from-orange-600 to-red-500'
  },
  {
    id: 10,
    title: 'Guacamole Casero con Totopos',
    ingredients: ['Palta', 'Tomates', 'Cebolla', 'Cilantro', 'Limones', 'Ajo'],
    time: '10 min',
    difficulty: 'Muy Fácil',
    instructions: [
      'Machacar las paltas maduras en un bowl',
      'Picar finamente tomates, cebolla, cilantro y ajo',
      'Mezclar todos los ingredientes con la palta',
      'Agregar jugo de limón al gusto',
      'Sazonar con sal y pimienta',
      'Servir con totopos o pan tostado'
    ],
    color: 'from-green-600 to-lime-500'
  }
];

export default function RecipesPage() {
  const { getActiveProducts } = useInventoryStore();
  const activeProducts = getActiveProducts();
  const [selectedIngredients, setSelectedIngredients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filteredRecipes, setFilteredRecipes] = useState(RECIPE_SUGGESTIONS);
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [generatedRecipes, setGeneratedRecipes] = useState([]);
  const [error, setError] = useState(null);

  const toggleIngredient = (name) => {
    setSelectedIngredients(prev => 
      prev.includes(name) 
        ? prev.filter(i => i !== name)
        : [...prev, name]
    );
  };

  const findRecipes = async () => {
    setLoading(true);
    setError(null);

    if (selectedIngredients.length === 0) {
      setFilteredRecipes(RECIPE_SUGGESTIONS);
      setGeneratedRecipes([]);
      setLoading(false);
      return;
    }

    try {
      // Llamar a la API de Gemini para generar recetas personalizadas
      const response = await fetch('http://localhost:3000/api/recipes/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ingredients: selectedIngredients
        })
      });

      if (!response.ok) {
        throw new Error('Error al generar recetas');
      }

      const data = await response.json();
      
      // Convertir las recetas generadas al formato de nuestro componente
      const formattedRecipes = data.recipes.map((recipe, index) => ({
        id: `generated-${index}`,
        title: recipe.title,
        ingredients: recipe.ingredients,
        time: recipe.time || '30 min',
        difficulty: recipe.difficulty || 'Media',
        instructions: recipe.instructions,
        color: ['from-purple-500 to-pink-500', 'from-blue-500 to-cyan-500', 'from-green-500 to-emerald-500'][index % 3],
        isGenerated: true
      }));

      setGeneratedRecipes(formattedRecipes);
      
      // También filtrar recetas predefinidas
      const filtered = RECIPE_SUGGESTIONS.filter(recipe =>
        selectedIngredients.some(selectedIng => 
          recipe.ingredients.some(recipeIng => {
            const selectedNormalized = selectedIng.toLowerCase();
            const recipeNormalized = recipeIng.toLowerCase();
            return selectedNormalized.includes(recipeNormalized) || 
                   recipeNormalized.includes(selectedNormalized);
          })
        )
      );
      
      setFilteredRecipes(filtered);
      setLoading(false);

    } catch (err) {
      console.error('Error generando recetas:', err);
      setError('No se pudieron generar recetas. Mostrando recetas locales.');
      
      // Fallback: mostrar solo recetas predefinidas filtradas
      const filtered = RECIPE_SUGGESTIONS.filter(recipe =>
        selectedIngredients.some(selectedIng => 
          recipe.ingredients.some(recipeIng => {
            const selectedNormalized = selectedIng.toLowerCase();
            const recipeNormalized = recipeIng.toLowerCase();
            return selectedNormalized.includes(recipeNormalized) || 
                   recipeNormalized.includes(selectedNormalized);
          })
        )
      );
      
      setFilteredRecipes(filtered);
      setGeneratedRecipes([]);
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center relative">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500/10 via-yellow-500/5 to-transparent blur-3xl -z-10" />
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 mb-4">
          <ChefHat className="w-8 h-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-500 to-yellow-600 bg-clip-text text-transparent">
          Generador de Recetas IA
        </h1>
        <p className="text-muted-foreground mt-2">
          Selecciona ingredientes y descubre recetas deliciosas
        </p>
      </div>

      {/* Selector de Ingredientes */}
      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Ingredientes Disponibles ({activeProducts.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {activeProducts.map((product) => (
              <button
                key={product.id}
                onClick={() => toggleIngredient(product.name)}
                className={`px-4 py-2 rounded-full border-2 transition-all ${
                  selectedIngredients.includes(product.name)
                    ? 'bg-primary text-primary-foreground border-primary scale-105 shadow-md'
                    : 'bg-secondary hover:border-primary/50'
                }`}
              >
                <span className="flex items-center gap-2">
                  {selectedIngredients.includes(product.name) && '✓'}
                  {product.name}
                  {product.days_left <= 2 && (
                    <Badge variant="destructive" className="ml-1 text-xs">
                      {product.days_left}d
                    </Badge>
                  )}
                </span>
              </button>
            ))}
          </div>

          <div className="flex gap-2">
            <Button 
              className="flex-1"
              onClick={findRecipes}
              disabled={loading || selectedIngredients.length === 0}
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Buscando recetas...
                </>
              ) : (
                <>
                  <ChefHat className="w-4 h-4 mr-2" />
                  Buscar Recetas ({selectedIngredients.length} seleccionados)
                </>
              )}
            </Button>
            {selectedIngredients.length > 0 && (
              <Button 
                variant="outline"
                onClick={() => setSelectedIngredients([])}
              >
                Limpiar
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Mensaje de error */}
      {error && (
        <Card className="border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20">
          <CardContent className="pt-6">
            <p className="text-sm text-yellow-800 dark:text-yellow-200">⚠️ {error}</p>
          </CardContent>
        </Card>
      )}

      {/* Recetas Generadas por IA */}
      {generatedRecipes.length > 0 && (
        <>
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-500" />
            <h2 className="text-2xl font-bold">Recetas Generadas por IA</h2>
            <Badge variant="default" className="bg-gradient-to-r from-purple-500 to-pink-500">
              Nuevo
            </Badge>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generatedRecipes.map((recipe) => (
              <Card 
                key={recipe.id}
                className="cursor-pointer hover:shadow-lg transition-all border-2 border-purple-200 hover:border-purple-500"
                onClick={() => setSelectedRecipe(recipe)}
              >
                <div className={`h-2 rounded-t-lg bg-gradient-to-r ${recipe.color}`} />
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{recipe.title}</span>
                    <Sparkles className="w-5 h-5 text-purple-500" />
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex gap-2">
                    <Badge variant="outline" className="flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {recipe.time}
                    </Badge>
                    <Badge variant="secondary">
                      {recipe.difficulty}
                    </Badge>
                    <Badge className="bg-purple-500">
                      IA
                    </Badge>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-2">Ingredientes necesarios:</p>
                    <div className="flex flex-wrap gap-1">
                      {recipe.ingredients.map((ing, i) => (
                        <span
                          key={i}
                          className="text-xs px-2 py-1 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900 dark:text-purple-200"
                        >
                          {ing}
                        </span>
                      ))}
                    </div>
                  </div>

                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full border-purple-300 hover:bg-purple-50"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedRecipe(recipe);
                    }}
                  >
                    Ver Receta Completa
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </>
      )}

      {/* Recetas Predefinidas */}
      {filteredRecipes.length > 0 && (
        <>
          <div className="flex items-center gap-2">
            <ChefHat className="w-5 h-5 text-orange-500" />
            <h2 className="text-2xl font-bold">Recetas Clásicas</h2>
          </div>
        </>
      )}

      {/* Recetas Sugeridas */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredRecipes.map((recipe) => (
          <Card 
            key={recipe.id}
            className="cursor-pointer hover:shadow-lg transition-all border-2 hover:border-primary/50"
            onClick={() => setSelectedRecipe(recipe)}
          >
            <div className={`h-2 rounded-t-lg bg-gradient-to-r ${recipe.color}`} />
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>{recipe.title}</span>
                <TrendingUp className="w-5 h-5 text-primary" />
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-2">
                <Badge variant="outline" className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {recipe.time}
                </Badge>
                <Badge variant="secondary">
                  {recipe.difficulty}
                </Badge>
              </div>
              
              <div>
                <p className="text-sm font-medium mb-2">Ingredientes necesarios:</p>
                <div className="flex flex-wrap gap-1">
                  {recipe.ingredients.map((ing, i) => (
                    <span
                      key={i}
                      className={`text-xs px-2 py-1 rounded-full ${
                        activeProducts.some(p => p.name.toLowerCase().includes(ing.toLowerCase()))
                          ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-200'
                          : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400'
                      }`}
                    >
                      {activeProducts.some(p => p.name.toLowerCase().includes(ing.toLowerCase())) && '✓ '}
                      {ing}
                    </span>
                  ))}
                </div>
              </div>

              <Button 
                variant="outline" 
                size="sm" 
                className="w-full"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedRecipe(recipe);
                }}
              >
                Ver Receta Completa
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Modal de Receta Completa */}
      {selectedRecipe && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedRecipe(null)}
        >
          <Card 
            className="max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={`h-3 rounded-t-lg bg-gradient-to-r ${selectedRecipe.color}`} />
            <CardHeader>
              <CardTitle className="text-2xl">{selectedRecipe.title}</CardTitle>
              <div className="flex gap-2 mt-2">
                <Badge variant="outline" className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {selectedRecipe.time}
                </Badge>
                <Badge variant="secondary">{selectedRecipe.difficulty}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                  🥘 Ingredientes
                </h3>
                <ul className="space-y-2">
                  {selectedRecipe.ingredients.map((ing, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${
                        activeProducts.some(p => p.name.toLowerCase().includes(ing.toLowerCase()))
                          ? 'bg-green-500'
                          : 'bg-gray-300'
                      }`} />
                      <span className="text-sm">{ing}</span>
                      {activeProducts.some(p => p.name.toLowerCase().includes(ing.toLowerCase())) && (
                        <Badge variant="success" className="ml-auto text-xs">Disponible</Badge>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                  👨‍🍳 Preparación
                </h3>
                <ol className="space-y-3">
                  {selectedRecipe.instructions.map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                        {i + 1}
                      </span>
                      <span className="text-sm pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <Button className="w-full" onClick={() => setSelectedRecipe(null)}>
                Cerrar
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
