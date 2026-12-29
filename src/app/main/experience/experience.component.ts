import { Component } from '@angular/core';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.component.html',
  styleUrls: ['./experience.component.scss']
})
export class ExperienceComponent {

  experiences = [
    {
      rol: 'Software Engineer',
      ubication: 'Trujillo, Perú',
      init: '2 nov. 2022',
      final: 'Actualidad',
      type: 'tiempo completo',
      company: 'NTT DATA PERÚ S.A.C.',
      description: `Desarrollo de aplicaciones web y móviles para proyectos internacionales con Angular (v. 12 y 15–18), TypeScript, Angular Material, PrimeNG y Web Components. Experiencia en microfrontends, aplicaciones WebView e híbridas con Ionic, Capacitor y SQLite, integración con APIs REST y comunicación con aplicaciones nativas. Implementación de pruebas con Jasmine, Karma y Jest, análisis de calidad de código y prácticas de CI/CD con GitHub Actions.`,
      projects: 'AFP Habitat (Chile), Banco Santander (Perú), Iberdrola y Helvetia CASER (España)'
    },
    {
      rol: 'Desarrollador Frontend',
      ubication: 'Lima, Perú',
      init: '26 feb. 2022',
      final: '28 sept. 2022',
      type: 'tiempo completo',
      company: 'SOLERA SYSTEMS S.A.C',
      description: `Desarrollo frontend de aplicaciones empresariales con Angular 15, Angular Material y Bootstrap Grid. Implementación de pruebas con Jasmine y Karma, análisis de calidad con SonarLint y SonarQube, y trabajo ágil con Scrum y Jira. Uso de Git y Azure Repos, con participación en presentaciones funcionales al cliente.`,
      projects: 'Sistema de Garantías para Komatsu-Mitsui Maquinarias Perú (KMMP)'
    },
    {
      rol: 'Desarrollador Frontend',
      ubication: 'Lima, Perú',
      init: '31 oct. 2021',
      final: '28 feb. 2022',
      type: 'tiempo completo',
      company: 'RUMILAB S.A.C',
      description: `Desarrollo de un MVP bancario para transferencias de dinero y pago de cuotas de préstamos. Construcción de la solución web con Angular y TypeScript, y de la experiencia móvil con Ionic y Android, usando Bootstrap para interfaces adaptables.`,
      projects: 'App Ahora+'
    },
    {
      rol: 'Desarrollador de Software',
      ubication: 'Tingo María, Perú',
      init: '30 nov. 2020',
      final: '30 sept. 2021',
      type: 'tiempo completo',
      company: 'LEAD WORKING PARTNER S.A.C.',
      description: `Desarrollo de interfaces y módulos para un mini ERP con Angular, Angular Material y Bootstrap 4. Mantenimiento y actualización de un ERP existente con AngularJS y Bootstrap 3, con mejoras en procesos de facturación y adaptación a requerimientos del cliente.`,
      projects: 'Simba ERP, Donca Mini ERP'
    },
    {
      rol: 'Desarrollador Frontend',
      ubication: 'Tingo María, Perú',
      init: '30 nov. 2019',
      final: '31 ago. 2020',
      type: 'tiempo completo',
      company: 'PORTAL WEB TM',
      description: `Desarrollo frontend de una mesa de partes virtual para digitalizar la recepción y gestión de trámites. Implementación de interfaces con PHP, Bootstrap y AJAX; también experiencia con Angular, Angular Material, MySQL y administración de despliegues mediante cPanel.`,
      projects: 'Mesa de Partes Virtual'
    }
  ]
}
