import { Component } from '@angular/core';

import { Cabecera } from './components/cabecera/cabecera';
import { Pie } from './components/pie/pie';

import { RouterOutlet } from '@angular/router';

@Component({
  imports: [Cabecera, Pie, RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {}
