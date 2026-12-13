import { Component } from '@angular/core';

interface Marca {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  esGrande: boolean;
  numero?: { x: number; y: number; texto: number };
}

// Calcula las 60 marcas de la esfera (cada 5, una grande con su número)
function calcularMarcas(): Marca[] {
  const marcas: Marca[] = [];
  for (let i = 0; i < 60; i++) {
    const angulo = (i / 60) * Math.PI * 2;
    const esGrande = i % 5 === 0;
    const radioInterior = esGrande ? 78 : 84;
    const marca: Marca = {
      x1: 100 + radioInterior * Math.sin(angulo),
      y1: 100 - radioInterior * Math.cos(angulo),
      x2: 100 + 90 * Math.sin(angulo),
      y2: 100 - 90 * Math.cos(angulo),
      esGrande,
    };
    if (esGrande) {
      marca.numero = {
        x: 100 + 66 * Math.sin(angulo),
        y: 104 - 66 * Math.cos(angulo),
        texto: i === 0 ? 60 : i,
      };
    }
    marcas.push(marca);
  }
  return marcas;
}

@Component({
  selector: 'app-cronometro',
  styleUrl: './cronometro.scss',
  templateUrl: './cronometro.html',
})
export class Cronometro {
  readonly marcas = calcularMarcas();
}
