import { Component } from '@angular/core';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { options } from '../constant';

interface Work {
  client: string;
  typeWork: string;
  image: string;
  detailImage: string;
  description: string;
  featuresTitle: string;
  features: string[];
  technologyStack: string;
  url: string;
}

@Component({
  selector: 'app-work',
  templateUrl: './work.component.html',
  styleUrls: ['./work.component.scss']
})
export class WorkComponent {

  public customOptions: OwlOptions = options;

  public works: Work[] = [
    {
      client: 'Etnica Eco-Friendly',
      typeWork: 'Landing Page Administrable',
      image: 'assets/img/etnica-project.png',
      detailImage: 'assets/img/etnica-admin.png',
      description: 'Sitio web con galería de fotos, carta diaria, chat para consultas, pedidos y reservaciones con envío automático de correos.',
      featuresTitle: 'Implementado en Firebase:',
      features: [
        'Hosting para el despliegue.',
        'Storage para imágenes.',
        'Database para la carta.',
        'Functions para notificaciones por e-mail.',
        'Authentication: control de acceso para la administración del sitio.'
      ],
      technologyStack: 'Angular, Firebase, GitHub, Bootstrap',
      url: 'https://etnica-restaurant.web.app'
    },
    {
      client: 'Everest Tattoo Studio',
      typeWork: 'Landing page',
      image: 'assets/img/everest-tattoo-studio.png',
      detailImage: 'assets/img/everest-tattoo-studio.png',
      description: 'Landing page de un estudio de tatuaje.',
      featuresTitle: '',
      features: [],
      technologyStack: 'Angular y TypeScript',
      url: 'https://lively-smoke-043417310.6.azurestaticapps.net/web'
    }
  ]

  public selectedWork: Work = this.works[0];
}
