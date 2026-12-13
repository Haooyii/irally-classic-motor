import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { VehiculosService } from '../../services/vehiculos.service';
import { TarjetaVehiculo } from '../../components/tarjeta-vehiculo/tarjeta-vehiculo';
import { Cronometro } from '../../components/cronometro/cronometro';
import { MapaEncuentro } from '../../components/mapa-encuentro/mapa-encuentro';

@Component({
  imports: [RouterLink, TarjetaVehiculo, Cronometro, MapaEncuentro],
  selector: 'app-inicio',
  styleUrl: './inicio.scss',
  templateUrl: './inicio.html',
})
export class Inicio {
  private servicio = inject(VehiculosService);

  destacados = this.servicio.obtenerDestacados();
  total = this.servicio.vehiculos().length;
}
