import { Service, signal } from '@angular/core';

import { Vehiculo } from '../models/vehiculo';
import datosVehiculos from '../data/vehiculos.json';

@Service()
export class VehiculosService {
  // Signal privada: solo este servicio puede cambiar la lista.
  // Se rellena con el mock JSON importado (no hace falta HttpClient).
  private readonly _vehiculos = signal<Vehiculo[]>(datosVehiculos as Vehiculo[]);

  // Versión de solo lectura para el resto de la aplicación
  readonly vehiculos = this._vehiculos.asReadonly();

  // Categorías sin repetir, en el orden en que aparecen
  obtenerCategorias(): string[] {
    return [...new Set(this._vehiculos().map((v) => v.categoria))];
  }

  obtenerDestacados(): Vehiculo[] {
    return this._vehiculos().filter((v) => v.esDestacado);
  }

  // Puede no existir: entonces devuelve undefined
  obtenerPorId(id: number): Vehiculo | undefined {
    return this._vehiculos().find((v) => v.id === id);
  }
}
