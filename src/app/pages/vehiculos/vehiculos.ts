import { Component, computed, inject, signal } from '@angular/core';

import { VehiculosService } from '../../services/vehiculos.service';
import { TarjetaVehiculo } from '../../components/tarjeta-vehiculo/tarjeta-vehiculo';

@Component({
  imports: [TarjetaVehiculo],
  selector: 'app-vehiculos',
  styleUrl: './vehiculos.scss',
  templateUrl: './vehiculos.html',
})
export class Vehiculos {
  // 1. Servicios
  private servicio = inject(VehiculosService);

  // 2. Datos fijos para pintar los filtros
  categorias = ['Todas', ...this.servicio.obtenerCategorias()];
  decadas = [1950, 1960, 1970];

  // 3. Signals: el estado de cada filtro
  busqueda = signal('');
  categoriaSeleccionada = signal('Todas');
  decadaSeleccionada = signal(0); // 0 = todas

  // 4. Computed: se recalcula solo cuando cambia alguna signal que lee
  vehiculosFiltrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const categoria = this.categoriaSeleccionada();
    const decada = this.decadaSeleccionada();

    return this.servicio.vehiculos().filter((v) => {
      const cumpleTexto = v.nombre.toLowerCase().includes(texto);
      const cumpleCategoria = categoria === 'Todas' || v.categoria === categoria;
      const cumpleDecada = decada === 0 || Math.floor(v.anio / 10) * 10 === decada;
      return cumpleTexto && cumpleCategoria && cumpleDecada;
    });
  });

  totalVehiculos = computed(() => this.servicio.vehiculos().length);

  // 5. Métodos: cambian las signals desde la plantilla
  cambiarBusqueda(evento: Event) {
    this.busqueda.set((evento.target as HTMLInputElement).value);
  }

  cambiarDecada(evento: Event) {
    this.decadaSeleccionada.set(Number((evento.target as HTMLSelectElement).value));
  }

  limpiarFiltros() {
    this.busqueda.set('');
    this.categoriaSeleccionada.set('Todas');
    this.decadaSeleccionada.set(0);
  }
}
