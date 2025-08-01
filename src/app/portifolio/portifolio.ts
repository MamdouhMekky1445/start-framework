import { Component } from '@angular/core';

@Component({
  selector: 'app-portifolio',
  imports: [],
  templateUrl: './portifolio.html',
  styleUrl: './portifolio.css',
})
export class Portifolio {
  portfolioItems = [
    { image: '/images/imgi_1_poert1.png' },
    { image: '/images/imgi_2_port2.png' },
    { image: '/images/imgi_3_port3.png' },
    { image: '/images/imgi_1_poert1.png' },
    { image: '/images/imgi_2_port2.png' },
    { image: '/images/imgi_3_port3.png' },
  ];

  selectedItem: any = null;

  openModal(item: any) {
    this.selectedItem = item;
  }

  closeModal() {
    this.selectedItem = null;
  }
}
