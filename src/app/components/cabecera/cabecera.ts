import { Component } from '@angular/core';

import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-cabecera',
  styleUrl: './cabecera.scss',
  templateUrl: './cabecera.html',
})
export class Cabecera {}
