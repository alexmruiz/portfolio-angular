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
      title: 'Desarrollador Java',
      subtitle: 'BeSoccer Pro',
      description:
        'Desarrollo de módulos para la gestión de patrocinadores y encuestas corporativas. Refactorización de una herramienta SEO mediante separación por capas y mejora de su flujo de uso. Reestructuración del módulo multimedia aplicando responsabilidad única. Participación en la migración de un monolito Java 8 a microservicios y en el desarrollo de APIs REST con Java 21 y Spring Boot.',
      type: 'work',
    },
    {
      year: '06/24 - 09/25',
      title: 'Desarrollador Java',
      subtitle: 'Factoría Biz',
      description:
        'Desarrollo de funcionalidades para la gestión y trazabilidad de inventario con Java 21, Spring Boot, PostgreSQL y Spring Security; pruebas con JUnit y Mockito. Desarrollo y mantenimiento de la plataforma LMS Infoba con arquitectura por capas, principios SOLID, Jenkins, SonarQube, OpenAPI/Swagger y pruebas con Testcontainers.',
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
      year: 'Formación continua',
      title: 'Cursos destacados',
      subtitle: 'Microservicios con Spring Boot, Cloud y Docker · JUnit 5 y Mockito · Modelado avanzado con MongoDB',
      description: '',
      type: 'course',
    },
    {
      year: '10/21 - 04/22',
      title: 'Prueba de acceso a la universidad para mayores de 25 años',
      subtitle: 'Universidad de Málaga',
      description: '',
      type: 'education',
    },
  ]);

  technicalSkills = [
    {
      category: 'Backend & APIs',
      items: [
        'Java 21/11',
        'Spring Boot',
        'Spring Cloud',
        'Spring Security',
        'Hibernate/JPA',
        'REST',
        'OpenAPI/Swagger',
        'RestClient',
      ],
    },
    {
      category: 'Arquitectura & Calidad',
      items: [
        'Microservicios',
        'Arquitectura Hexagonal y por Capas',
        'SOLID',
        'Clean Code',
        'JUnit 5',
        'Mockito',
        'Testcontainers',
      ],
    },
    {
      category: 'Datos & Frontend',
      items: ['PostgreSQL', 'MySQL', 'MongoDB', 'SQL', 'JavaScript (ES6+)'],
    },
    {
      category: 'DevOps & Metodologías',
      items: ['Docker', 'Git', 'GitHub Actions', 'Jenkins', 'Jira', 'Confluence', 'Agile/Scrum'],
    },
  ];

  downloadCV() {
    window.open('assets/pdf/CV_ALEJANDRO_MOYA_RUIZ.pdf', '_blank');
  }
}
