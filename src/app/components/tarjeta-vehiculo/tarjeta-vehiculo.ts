import { Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Vehiculo } from '../../models/vehiculo';

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-tarjeta-vehiculo',
  styleUrl: './tarjeta-vehiculo.scss',
  templateUrl: './tarjeta-vehiculo.html',
})
export class TarjetaVehiculo {
  // El coche llega desde la página que usa la tarjeta (inicio o catálogo)
  vehiculo = input.required<Vehiculo>();
}
