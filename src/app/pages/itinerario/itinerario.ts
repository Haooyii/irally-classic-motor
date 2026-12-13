import { Component, inject } from '@angular/core';

import { ProgramaService } from '../../services/programa.service';
import { MapaRuta } from '../../components/mapa-ruta/mapa-ruta';

@Component({
  imports: [MapaRuta],
  selector: 'app-itinerario',
  styleUrl: './itinerario.scss',
  templateUrl: './itinerario.html',
})
export class Itinerario {
  private servicio = inject(ProgramaService);

  actividades = this.servicio.actividades;
  etapas = this.servicio.etapas;
}
