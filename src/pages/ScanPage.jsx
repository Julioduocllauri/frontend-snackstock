import { useState, useRef } from 'react';
import { Card, CardHeader, CardTitle, CardContent, Button } from '@/components/ui';
import { Camera, Upload, Loader2, X, Image as ImageIcon } from 'lucide-react';

export default function ScanPage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [rawText, setRawText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleScan = async () => {
    if (!rawText.trim() && !selectedFile) return;

    setIsProcessing(true);
    
    // Simular procesamiento OCR
    setTimeout(() => {
      setIsProcessing(false);
      alert('✨ Funcionalidad en desarrollo!\n\n' +
            '📸 La imagen sería procesada con OCR\n' +
            '🤖 Los productos se extraerían automáticamente\n' +
            '✅ Aparecería un modal para verificar y editar antes de guardar');
    }, 2000);
  };

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      {/* Header con gradiente */}
      <div className="text-center relative">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent blur-3xl -z-10" />
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
          <Camera className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          Escanear Boleta
        </h1>
        <p className="text-muted-foreground mt-2">
          Sube una foto o pega el texto para detectar productos automáticamente
        </p>
      </div>

      <Card className="border-2">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <Upload className="w-5 h-5 text-primary" />
            Cargar Imagen de Boleta
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Vista previa de imagen */}
          {previewUrl ? (
            <div className="relative group">
              <img 
                src={previewUrl} 
                alt="Preview" 
                className="w-full h-64 object-contain rounded-lg border-2 border-primary/20 bg-muted"
              />
              <Button
                variant="destructive"
                size="icon"
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity"
                onClick={handleRemoveFile}
              >
                <X className="w-4 h-4" />
              </Button>
              <div className="absolute bottom-2 left-2 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm">
                {selectedFile?.name}
              </div>
            </div>
          ) : (
            /* Área de drag & drop */
            <div 
              className="border-2 border-dashed border-primary/30 rounded-lg p-12 text-center hover:border-primary/60 transition-colors cursor-pointer bg-gradient-to-br from-primary/5 to-transparent"
              onClick={handleButtonClick}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFileSelect}
              />
              <div className="flex flex-col items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <ImageIcon className="w-8 h-8 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-foreground mb-1">
                    Arrastra tu imagen aquí
                  </p>
                  <p className="text-sm text-muted-foreground mb-3">
                    O haz clic para seleccionar
                  </p>
                  <Button variant="secondary" type="button">
                    <Upload className="w-4 h-4 mr-2" />
                    Seleccionar Archivo
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  Formatos: JPG, PNG, HEIC • Máx: 10MB
                </p>
              </div>
            </div>
          )}

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground font-semibold">
                O pega el texto manualmente
              </span>
            </div>
          </div>

          {/* Área de texto manual */}
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              📝 Texto extraído de la boleta
            </label>
            <textarea
              className="w-full min-h-[150px] rounded-md border border-input bg-background px-3 py-2 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
              placeholder="Ejemplo:&#10;LECHE COLUN DESCREMADA    $1.190&#10;POLLO TROZADO             $4.500&#10;LECHUGA                   $890&#10;..."
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
            />
          </div>

          <Button 
            className="w-full h-12 text-base font-semibold"
            onClick={handleScan}
            disabled={isProcessing || (!rawText.trim() && !selectedFile)}
          >
            {isProcessing ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Procesando con OCR...
              </>
            ) : (
              <>
                <Camera className="w-5 h-5 mr-2" />
                Procesar Boleta
              </>
            )}
          </Button>

          {/* Ayuda */}
          <div className="bg-blue-50 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
            <p className="text-sm text-blue-800 dark:text-blue-200">
              <strong>💡 Tip:</strong> Para mejores resultados, asegúrate que la foto esté bien iluminada y enfocada.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
