import { Component, signal } from '@angular/core';

interface CVItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  type: 'work' | 'education' | 'course';
}

@Component({
  selector: 'app-cv',
  standalone: true,
  imports: [],
  templateUrl: './cv.html',
  styleUrl: './cv.css',
})
export class Cv {
  cvData = signal<CVItem[]>([
    {
      year: '11/25 - 08/26',
      title: 'Desarrollador Web Full Stack',
      subtitle: 'BeSoccer Pro',
      description:
        'Desarrollo y mantenimiento de aplicaciones web con PHP y Laravel. Implementación de nuevas funcionalidades, optimización de módulos, refactorización de código y resolución de incidencias en producción.',
      type: 'work',
    },
    {
      year: '06/24 - 09/25',
      title: 'Desarrollador Web Java y PHP',
      subtitle: 'Factoría Biz',
      description:
        'Desarrollo de aplicaciones web con Java y Spring Boot, y PHP y Laravel. Implementación de funcionalidades backend y frontend, APIs, gestión de inventario y mantenimiento de plataformas web.',
      type: 'work',
    },
    {
      year: '10/22 - 06/24',
      title: 'Grado Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)',
      subtitle: 'Cesur',
      description:
        'Formación técnica orientada al desarrollo de aplicaciones multiplataforma, con especial enfoque en Java y bases de la programación backend.',
      type: 'education',
    },
    {
      year: '10/21 - 04/22',
      title: 'Prueba de acceso a la universidad para mayores de 25 años',
      subtitle: 'Universidad de Málaga',
      description: '',
      type: 'education',
    },
  ]);

  downloadCV() {
    window.open('assets/pdf/CV_ALEJANDRO_MOYA_RUIZ.pdf', '_blank');
  }
}
