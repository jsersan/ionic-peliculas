import { Component, OnInit, Input } from '@angular/core';
import { MoviesService } from '../../services/movies.service';
import { PeliculaDetalle, Cast } from '../../tabs/interfaces/interfaces';
import { ModalController } from '@ionic/angular';
import { DataLocalService } from 'src/app/services/data-local.service';

@Component({
  selector: 'app-detalle',
  templateUrl: './detalle.component.html',
  styleUrls: ['./detalle.component.scss'],
})
export class DetalleComponent implements OnInit {

  @Input() id;
  @Input() actor;

  pelicula: PeliculaDetalle = {};
  actores: Cast[] = [];
  oculto = 150;
  estrella = 'star-outline';

  slideOptActores = {
    slidesPerView: 3.3,
    freeMode: true,
    spaceBetween: -5
  };

  constructor( private moviesService: MoviesService,
               private modalCtrl: ModalController,
               private dataLocal: DataLocalService) {}

  ngOnInit() {

    this.dataLocal.existePelicula(this.id)
      .then( existe => this.estrella = ( existe ? 'star' : 'star-outline'));

    // console.log('Detalle.Component existe: ', existe);

    this.moviesService.getPeliculaDetalle(this.id)
      .subscribe( resp => {
          console.log(resp);
          this.pelicula = resp;
      });

      this.moviesService.getActoresPelicula(this.id)
      .subscribe( resp => {
          console.log(resp);
          this.actores = resp.cast;
      });
  }

  regresar() {
    this.modalCtrl.dismiss();
  }

  async verActor( id: string ) {

    const modal = await this.modalCtrl.create({
      component: DetalleComponent,
      componentProps: {      // Los objetos que quiero mandar, en este caso el id
          id
      }
    });

    modal.present();
}


  favorito() {
    const existe = this.dataLocal.guardarPelicula( this.pelicula );
    this.estrella = ( existe) ? 'star' : 'star-outline';
  }
}
