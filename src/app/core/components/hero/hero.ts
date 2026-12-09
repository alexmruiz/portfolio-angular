import { Component, HostListener, signal } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  // Definimos el stack para que sea fácil de actualizar
  techStack = [
    { name: 'Java', icon: 'fa-brands fa-java' },
    { name: 'Spring Boot', icon: 'fa-solid fa-leaf' },
    { name: 'Spring Security', icon: 'fa-solid fa-shield-halved' },
    { name: 'Hibernate / JPA', icon: 'fa-solid fa-database' },
    { name: 'APIs REST', icon: 'fa-solid fa-code' },
    { name: 'PostgreSQL', icon: 'fa-solid fa-database' },
    { name: 'Docker', icon: 'fa-brands fa-docker' },
  ];

  isScrolled = signal(false);

  @HostListener('window:scroll', [])
  onWindowScroll() {
    // Si el scroll vertical es mayor a 50px, ocultamos la flecha
    const offset =
      window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
    this.isScrolled.set(offset > 50);
  }
}
window.addEventListener('scroll', () => {
  document.body.classList.toggle('scrolled', window.scrollY > 50);
});
