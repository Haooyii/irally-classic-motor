import { Service, signal } from '@angular/core';

import { Actividad, Etapa } from '../models/programa';
import datosPrograma from '../data/programa.json';

@Service()
export class ProgramaService {
  private readonly _actividades = signal<Actividad[]>(datosPrograma.actividades as Actividad[]);
  private readonly _etapas = signal<Etapa[]>(datosPrograma.etapas);

  readonly actividades = this._actividades.asReadonly();
  readonly etapas = this._etapas.asReadonly();
}
