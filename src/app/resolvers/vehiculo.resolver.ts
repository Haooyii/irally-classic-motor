import { inject } from '@angular/core';
import { RedirectCommand, ResolveFn, Router } from '@angular/router';

import { Vehiculo } from '../models/vehiculo';
import { VehiculosService } from '../services/vehiculos.service';

// Busca el coche antes de entrar en /vehiculos/:id. Si no existe, vuelve al catálogo.
export const vehiculoResolver: ResolveFn<Vehiculo | RedirectCommand> = (route) => {
  const servicio = inject(VehiculosService);
  const router = inject(Router);

  const vehiculo = servicio.obtenerPorId(Number(route.paramMap.get('id')));

  return vehiculo ?? new RedirectCommand(router.parseUrl('/vehiculos'));
};

// Título de la pestaña con el nombre del coche
export const vehiculoTitulo: ResolveFn<string> = (route) => {
  const vehiculo = inject(VehiculosService).obtenerPorId(Number(route.paramMap.get('id')));
  return vehiculo ? `${vehiculo.nombre} · IRally` : 'Vehículo · IRally';
};
