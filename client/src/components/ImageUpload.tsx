import { useState, useRef } from 'react';
import { Upload, X, ImageIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface ImageUploadProps {
  onUpload?: (url: string, publicId: string) => void;
  onError?: (error: string) => void;
  multiple?: boolean;
  className?: string;
  acceptedTypes?: string;
  maxSize?: number; // in MB
}

export function ImageUpload({
  onUpload,
  onError,
  multiple = false,
  className = '',
  acceptedTypes = 'image/*',
  maxSize = 5,
}: ImageUploadProps) {
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const validateFile = (file: File): string | null => {
    if (!file.type.startsWith('image/')) {
      return 'Nur Bilddateien sind erlaubt';
    }
    
    const maxSizeBytes = maxSize * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      return `Datei zu groß. Maximum: ${maxSize}MB`;
    }
    
    return null;
  };

  const uploadFile = async (file: File) => {
    const validation = validateFile(file);
    if (validation) {
      const error = validation;
      onError?.(error);
      toast({
        title: 'Upload Fehler',
        description: error,
        variant: 'destructive',
      });
      return;
    }

    setUploading(true);
    
    try {
      const formData = new FormData();
      formData.append('image', file);
      
      const response = await fetch('/api/upload/image', {
        method: 'POST',
        body: formData,
        // Don't set Content-Type header, let browser set it with boundary for FormData
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.url && result.publicId) {
        onUpload?.(result.url, result.publicId);
        toast({
          title: 'Upload erfolgreich',
          description: 'Bild wurde hochgeladen',
        });
      } else {
        throw new Error('Ungültige Antwort vom Server');
      }
    } catch (error) {
      const errorMessage = 'Fehler beim Hochladen des Bildes';
      onError?.(errorMessage);
      toast({
        title: 'Upload Fehler',
        description: errorMessage,
        variant: 'destructive',
      });
      console.error('Upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  const uploadMultipleFiles = async (files: FileList) => {
    const formData = new FormData();
    const validFiles: File[] = [];
    
    // Validate all files first
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const validation = validateFile(file);
      if (validation) {
        toast({
          title: 'Upload Fehler',
          description: `${file.name}: ${validation}`,
          variant: 'destructive',
        });
        continue;
      }
      validFiles.push(file);
      formData.append('images', file);
    }
    
    if (validFiles.length === 0) {
      return;
    }

    setUploading(true);
    
    try {
      const response = await fetch('/api/upload/images', {
        method: 'POST',
        body: formData,
      });
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const result = await response.json();
      
      if (result.images && Array.isArray(result.images)) {
        result.images.forEach((img: any) => {
          if (img.url && img.publicId) {
            onUpload?.(img.url, img.publicId);
          }
        });
        toast({
          title: 'Upload erfolgreich',
          description: `${result.images.length} Bilder wurden hochgeladen`,
        });
      }
    } catch (error) {
      const errorMessage = 'Fehler beim Hochladen der Bilder';
      onError?.(errorMessage);
      toast({
        title: 'Upload Fehler',
        description: errorMessage,
        variant: 'destructive',
      });
      console.error('Multiple upload error:', error);
    } finally {
      setUploading(false);
    }
  };

  const handleFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    
    if (multiple) {
      uploadMultipleFiles(files);
    } else {
      uploadFile(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    handleFiles(e.dataTransfer.files);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
    // Reset input value to allow same file selection
    e.target.value = '';
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={`relative ${className}`}>
      <input
        ref={fileInputRef}
        type="file"
        accept={acceptedTypes}
        multiple={multiple}
        onChange={handleFileInput}
        className="hidden"
        data-testid="file-input-hidden"
      />
      
      <div
        className={`
          border-2 border-dashed rounded-lg p-8 text-center cursor-pointer
          transition-colors duration-200
          ${dragOver ? 'border-primary bg-primary/5' : 'border-muted-foreground/25'}
          ${uploading ? 'pointer-events-none opacity-50' : 'hover:border-primary hover:bg-primary/5'}
        `}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={openFileDialog}
        data-testid="upload-dropzone"
      >
        <div className="flex flex-col items-center space-y-4">
          <div className="p-3 rounded-full bg-primary/10">
            {uploading ? (
              <div className="animate-spin w-6 h-6 border-2 border-primary border-t-transparent rounded-full" />
            ) : (
              <ImageIcon className="w-6 h-6 text-primary" />
            )}
          </div>
          
          <div className="space-y-2">
            <h3 className="text-lg font-medium">
              {uploading ? 'Wird hochgeladen...' : 'Bild hochladen'}
            </h3>
            <p className="text-sm text-muted-foreground">
              {multiple ? 'Mehrere Dateien' : 'Eine Datei'} hierher ziehen oder klicken zum Auswählen
            </p>
            <p className="text-xs text-muted-foreground">
              Maximale Dateigröße: {maxSize}MB
            </p>
          </div>
          
          <Button 
            variant="outline" 
            disabled={uploading}
            type="button"
            data-testid="button-select-file"
          >
            <Upload className="w-4 h-4 mr-2" />
            {uploading ? 'Wird hochgeladen...' : 'Datei auswählen'}
          </Button>
        </div>
      </div>
    </div>
  );
}