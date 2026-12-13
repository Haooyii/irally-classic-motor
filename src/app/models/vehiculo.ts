// Forma de cada coche del mock JSON (data/vehiculos.json)
export interface Vehiculo {
  id: number;
  dorsal: number;
  nombre: string;
  anio: number;
  categoria: string;
  potenciaCv: number;
  motor: string;
  cilindradaCc: number;
  pesoKg: number;
  velocidadMaxima: number;
  historial: string; // resumen corto para la tarjeta
  historia: string; // texto largo para la ficha
  equipo: string; // piloto y copiloto
  imagen: string; // ruta dentro de public/
  descripcionImagen: string; // texto del alt
  creditoImagen: string; // autor y licencia (las fotos son de Wikimedia Commons)
  urlCredito: string;
  esDestacado: boolean;
}
