import { Component, computed, inject, signal } from '@angular/core';

import { VehiculosService } from '../../services/vehiculos.service';

// Forma de los datos del formulario
interface DatosInscripcion {
  nombre: string;
  email: string;
  telefono: string;
  copiloto: string;
  vehiculo: string;
  anio: string;
  categoria: string;
  matricula: string;
  aceptaReglamento: boolean;
}

const VACIO: DatosInscripcion = {
  nombre: '',
  email: '',
  telefono: '',
  copiloto: '',
  vehiculo: '',
  anio: '',
  categoria: '',
  matricula: '',
  aceptaReglamento: false,
};

// Expresiones regulares de validación
const PATRON_EMAIL = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i;
const PATRON_TELEFONO = /^[6-9]\d{2} ?\d{3} ?\d{3}$/;

@Component({
  selector: 'app-inscripcion',
  styleUrl: './inscripcion.scss',
  templateUrl: './inscripcion.html',
})
export class Inscripcion {
  private servicio = inject(VehiculosService);

  categorias = this.servicio.obtenerCategorias();

  // Signals: lo que ha escrito el usuario y en qué paso está
  datos = signal<DatosInscripcion>({ ...VACIO });
  intentoEnviar = signal(false); // los errores solo se enseñan tras pulsar "Enviar"
  enviado = signal(false);

  // Computed: un mensaje por campo ('' = correcto). Se recalcula al cambiar "datos".
  errores = computed(() => {
    const d = this.datos();
    const anio = Number(d.anio);
    return {
      nombre: d.nombre.trim() ? '' : 'Escribe tu nombre y apellidos.',
      email: PATRON_EMAIL.test(d.email) ? '' : 'El correo no es válido. Ejemplo: nombre@gmail.com.',
      telefono:
        !d.telefono || PATRON_TELEFONO.test(d.telefono) ? '' : 'El teléfono debe tener 9 cifras.',
      copiloto: '', // opcional: siempre es válido
      vehiculo: d.vehiculo.trim() ? '' : 'Indica la marca y el modelo.',
      anio:
        anio >= 1900 && anio <= 1985
          ? ''
          : 'Solo admitimos vehículos fabricados entre 1900 y 1985.',
      categoria: d.categoria ? '' : 'Elige una categoría.',
      matricula: d.matricula.trim() ? '' : 'Escribe la matrícula del vehículo.',
      aceptaReglamento: d.aceptaReglamento ? '' : 'Debes aceptar el reglamento para inscribirte.',
    };
  });

  esValido = computed(() => Object.values(this.errores()).every((mensaje) => mensaje === ''));

  // Devuelve el error de un campo solo si ya se ha intentado enviar
  error(campo: keyof DatosInscripcion): string {
    return this.intentoEnviar() ? this.errores()[campo] : '';
  }

  // Actualiza un campo de texto o select sin tocar los demás
  actualizar(campo: keyof DatosInscripcion, evento: Event) {
    const valor = (evento.target as HTMLInputElement).value;
    this.datos.update((d) => ({ ...d, [campo]: valor }));
    this.enviado.set(false);
  }

  actualizarCasilla(evento: Event) {
    const marcada = (evento.target as HTMLInputElement).checked;
    this.datos.update((d) => ({ ...d, aceptaReglamento: marcada }));
  }

  enviar(evento: Event) {
    evento.preventDefault(); // no recargar la página
    this.intentoEnviar.set(true);
    this.enviado.set(this.esValido());
  }

  vaciar() {
    this.datos.set({ ...VACIO });
    this.intentoEnviar.set(false);
    this.enviado.set(false);
  }
}
