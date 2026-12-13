import { Routes } from '@angular/router';
import { Inicio } from './pages/inicio/inicio';
import { vehiculoResolver, vehiculoTitulo } from './resolvers/vehiculo.resolver';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full',
  },
  {
    path: 'inicio',
    title: 'Inicio · IRally',
    component: Inicio,
  },
  {
    path: 'vehiculos',
    title: 'Vehículos · IRally',
    loadComponent: () => import('./pages/vehiculos/vehiculos').then((m) => m.Vehiculos),
  },
  {
    path: 'vehiculos/:id',
    title: vehiculoTitulo,
    resolve: { vehiculo: vehiculoResolver },
    loadComponent: () =>
      import('./pages/detalle-vehiculo/detalle-vehiculo').then((m) => m.DetalleVehiculo),
  },
  {
    path: 'itinerario',
    title: 'Itinerario · IRally',
    loadComponent: () => import('./pages/itinerario/itinerario').then((m) => m.Itinerario),
  },
  {
    path: 'inscripcion',
    title: 'Inscripción · IRally',
    loadComponent: () => import('./pages/inscripcion/inscripcion').then((m) => m.Inscripcion),
  },
  {
    path: 'guia-estilo',
    title: 'Guía de estilo · IRally',
    loadComponent: () => import('./pages/guia-estilo/guia-estilo').then((m) => m.GuiaEstilo),
  },
  {
    path: '**',
    title: 'No encontrado · IRally',
    loadComponent: () => import('./pages/no-encontrado/no-encontrado').then((m) => m.NoEncontrado),
  },
];
