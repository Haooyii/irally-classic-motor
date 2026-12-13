import { Component, inject } from '@angular/core';

import { VehiculosService } from '../../services/vehiculos.service';
import { TarjetaVehiculo } from '../../components/tarjeta-vehiculo/tarjeta-vehiculo';

@Component({
  imports: [TarjetaVehiculo],
  selector: 'app-guia-estilo',
  styleUrl: './guia-estilo.scss',
  templateUrl: './guia-estilo.html',
})
export class GuiaEstilo {
  private servicio = inject(VehiculosService);

  // La clase de cada muestra coincide con un modificador de .muestra__color (mismo token SCSS)
  colores = [
    { nombre: 'Nogal', hex: '#3B2416', clase: 'nogal' },
    { nombre: 'Cuero negro', hex: '#1A1410', clase: 'cuero-negro' },
    { nombre: 'Panel', hex: '#241B15', clase: 'panel' },
    { nombre: 'Cromo', hex: '#C9CDD0', clase: 'cromo' },
    { nombre: 'Marfil', hex: '#EFE6D2', clase: 'marfil' },
    { nombre: 'Cuero tan', hex: '#B98450', clase: 'cuero-tan' },
    { nombre: 'Latón', hex: '#B8924F', clase: 'laton' },
    { nombre: 'Verde carreras', hex: '#12372A', clase: 'verde' },
    { nombre: 'Burdeos', hex: '#6E1A26', clase: 'burdeos' },
  ];

  botones = [
    { nombre: 'Cromo', clase: 'boton--cromo', texto: 'Inscribirme' },
    { nombre: 'Latón', clase: 'boton--laton', texto: 'Inscribirse' },
    { nombre: 'Cuero', clase: 'boton--cuero', texto: 'Ver programa' },
    { nombre: 'Verde', clase: 'boton--verde', texto: 'Ver ficha' },
  ];

  // Clase que simula cada estado ('' = normal)
  estados = [
    { nombre: 'Normal', clase: '' },
    { nombre: 'Hover', clase: 'boton--hover' },
    { nombre: 'Focus', clase: 'boton--focus' },
    { nombre: 'Active', clase: 'boton--active' },
    { nombre: 'Disabled', clase: 'boton--disabled' },
  ];

  ejemplo = this.servicio.obtenerDestacados()[0];
}
