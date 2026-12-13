import { Component, input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

import { Vehiculo } from '../../models/vehiculo';

@Component({
  imports: [RouterLink, DecimalPipe],
  selector: 'app-detalle-vehiculo',
  styleUrl: './detalle-vehiculo.scss',
  templateUrl: './detalle-vehiculo.html',
})
export class DetalleVehiculo {
  // Lo rellena el resolver (resolve: { vehiculo }) gracias a withComponentInputBinding()
  vehiculo = input.required<Vehiculo>();
}
