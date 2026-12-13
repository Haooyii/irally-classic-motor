// Una actividad del cronograma del día
export interface Actividad {
  hora: string;
  titulo: string;
  descripcion: string;
  etiqueta?: string; // por ejemplo "CH1" o "Regularidad"
  tipo?: 'control' | 'tramo';
}

// Una etapa de la ruta
export interface Etapa {
  numero: number;
  nombre: string;
  km: number;
  descripcion: string;
}
