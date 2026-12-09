import { Component, signal } from '@angular/core';
import { Project } from './models/project.model';
import { ProjectCardComponent } from './projects-card/projects-card';
import { ProjectsModal } from './projects-modal/projects-modal';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [ProjectCardComponent, ProjectsModal],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  selectedProject = signal<Project | null>(null);

  projects: Project[] = [
    // Sistema de Control de Inventario
    {
      id: 1,
      title: 'Sistema de Gestión de Inventario',
      shortDesc:
        'Aplicación web para la gestión y trazabilidad de inventario desarrollada con Java y Spring Boot.',

      overview:
        'Aplicación web para el control, la gestión y la trazabilidad de inventario en tiempo real, desarrollada con Java 21 y Spring Boot 3.',

      features: [
        'Gestión y trazabilidad de inventario en tiempo real',
        'Autenticación y autorización mediante Spring Security',
        'Gestión de usuarios, roles y permisos',
        'Pruebas unitarias y de integración con JUnit y Mockito',
      ],

      architecture:
        'Aplicación desarrollada con Java 21 y Spring Boot 3, con PostgreSQL para la persistencia, Spring Security para la autenticación y autorización, y Thymeleaf, Tailwind CSS y Alpine.js para la interfaz.',

      image: 'assets/img/projects-img/imgInventory/i1.png',

      backendRepo: 'https://github.com/alexmruiz/Inventory-backend',

      tech: [
        'Java 21',
        'Spring Boot 3',
        'Spring Data JPA',
        'PostgreSQL',
        'Spring Security',
        'Thymeleaf',
        'Tailwind CSS',
        'Alpine.js',
        'JUnit',
        'Mockito',
      ],
    },
    // StayBook
    {
      id: 2,
      title: 'StayBook · Plataforma Backend de Reservas Hoteleras',
      shortDesc:
        'Arquitectura de microservicios para reservas hoteleras desarrollada con Java y Spring Boot.',

      overview:
        'StayBook es una plataforma backend de reservas hoteleras desarrollada mediante una arquitectura de microservicios. Está compuesta por servicios independientes para autenticación, hoteles, reservas, reseñas y notificaciones. El proyecto aborda aspectos como la comunicación entre servicios, seguridad con JWT, mensajería asíncrona con RabbitMQ, resiliencia y control de concurrencia en las operaciones de reserva.',

      features: [
        'Auth: registro, autenticación mediante JWT y gestión de usuarios',
        'Hotels: catálogo y gestión de hoteles, ciudades y servicios',
        'Booking: gestión de disponibilidad y ciclo de vida de las reservas',
        'Reviews: gestión de reseñas y valoraciones de hoteles',
        'Notifications: servicio desacoplado para gestionar el envío de notificaciones por correo electrónico',
        'RabbitMQ: comunicación asíncrona entre servicios mediante un broker de mensajería',
        'Gateway: enrutamiento de peticiones y validación de JWT',
        'Resilience4j: mecanismos de tolerancia a fallos mediante Circuit Breaker',
        'Control de concurrencia mediante bloqueos pesimistas para evitar overbooking',
        'APIs REST documentadas con OpenAPI/Swagger',
      ],

      architecture:
        'Arquitectura distribuida basada en microservicios Java con Spring Boot y Spring Cloud. Los servicios de dominio mantienen responsabilidades independientes y persistencia aislada. La comunicación síncrona se realiza mediante RestClient y HTTP Interfaces, mientras que RabbitMQ permite desacoplar el procesamiento de notificaciones mediante mensajería asíncrona.',

      architectureSections: [
        {
          title: 'Servicios y puertos',
          description:
            'Gateway 8090 · Hotels 8080 · Reviews 8081 · Booking 8082 · Auth 8083 · Config Server 8888. El servicio Notifications utiliza el puerto definido en su configuración.',
        },
        {
          title: 'Persistencia y comunicación',
          description:
            'Los servicios de dominio utilizan bases de datos PostgreSQL independientes. Booking consulta Hotels y Reviews mediante comunicación HTTP. Hotels también consulta Reviews. La comunicación asíncrona para las notificaciones se gestiona mediante RabbitMQ.',
        },
        {
          title: 'Mensajería y notificaciones',
          description:
            'Notifications centraliza la gestión de notificaciones del sistema. Actualmente consume mensajes a través de RabbitMQ y se encarga del envío de correos electrónicos a los usuarios, manteniendo desacoplada esta responsabilidad del resto de servicios.',
        },
        {
          title: 'Seguridad y resiliencia',
          description:
            'Spring Security y JWT permiten gestionar la autenticación y autorización. El Gateway valida los tokens y aplica las restricciones de acceso. Resilience4j incorpora el patrón Circuit Breaker para mejorar la tolerancia a fallos en las comunicaciones entre servicios.',
        },
        {
          title: 'Concurrencia y reservas',
          description:
            'Se utilizan bloqueos pesimistas mediante PESSIMISTIC_WRITE para proteger las operaciones de reserva y evitar condiciones de carrera cuando varios usuarios intentan reservar simultáneamente la última habitación disponible.',
        },
        {
          title: 'Testing y calidad',
          description:
            'Pruebas unitarias y de integración con JUnit 5, Mockito y Testcontainers. Documentación de las APIs REST mediante OpenAPI/Swagger. Integración continua con GitHub Actions y análisis de calidad mediante SonarCloud.',
        },
        {
          title: 'Estado de desarrollo',
          description:
            'Proyecto personal en evolución. Config Server es opcional en los servicios que lo declaran. Hotels, Booking y Reviews utilizan ddl-auto=create-drop; Auth utiliza update. Hay Dockerfiles para Hotels y Reviews, pero no una orquestación completa. Antes de producción faltan migraciones versionadas, gestión segura de secretos y despliegue integral. GitHub Actions ejecuta Maven verify y SonarCloud, que requiere el secreto SONAR_TOKEN.',
        },
      ],

      image: 'assets/img/projects-img/imgStaybook/booking.png',
      images: [
        'assets/img/projects-img/imgStaybook/booking.png',
        'assets/img/projects-img/imgStaybook/amenities.png',
        'assets/img/projects-img/imgStaybook/reviews.png',
        'assets/img/projects-img/imgStaybook/diagrama_staybook.png',
      ],

      videoUrl: undefined,

      backendRepo:
        'https://github.com/alexmruiz/staybook-microservices',

      tech: [
        'Java 21',
        'Spring Boot 3',
        'Spring Cloud',
        'Spring Security',
        'JWT',
        'Spring Data JPA',
        'PostgreSQL',
        'RestClient',
        'HTTP Interfaces',
        'RabbitMQ',
        'Resilience4j',
        'Circuit Breaker',
        'JUnit 5',
        'Mockito',
        'Testcontainers',
        'OpenAPI / Swagger',
        'Docker',
        'GitHub Actions',
        'SonarCloud',
      ],
    },

  ];

  open(project: Project) {
    this.selectedProject.set(project);
    document.body.style.overflow = 'hidden';
  }

  close() {
    this.selectedProject.set(null);
    document.body.style.overflow = 'auto';
  }
}
