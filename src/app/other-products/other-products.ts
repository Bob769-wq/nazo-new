import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
interface ProductsList {
  id: number;
  img: string;
  title: string;
  link: string;
}
@Component({
  selector: 'app-other-products',
  imports: [RouterLink],
  template: `
    <div
      class="mx-auto media-screen-87.5rem:max-w-1400 media-screen-75rem:max-w-1200 media-screen-62rem:max-w-992 md:max-w-3xl media-screen-36rem:max-w-xl px-4"
    >
      <div class="grid grid-cols-2 md:grid-cols-4 gap-6 py-28">
        @for (item of productItem; track item.id) {
          <div class="flex flex-col shadow-md">
            <a [routerLink]="item.link" class="aspect-square bg-gray-100 overflow-hidden">
              <img
                [src]="item.img"
                class="w-full h-full object-cover hover:scale-105 transition-transform divide-red-500"
                [alt]="item.title"
              />
            </a>
            <div class="p-4 flex flex-col gap-6">
              <h3 class="font-bold min-h-11">{{ item.title }}</h3>
              <a
                [routerLink]="item.link"
                class="bg-black text-white rounded text-center py-2 hover:bg-hover-button"
                >前往查看</a
              >
            </div>
          </div>
        }
      </div>
    </div>
  `,
  styles: ``,
})
export class OtherProducts {
  productItem: ProductsList[] = [
    {
      id: 1,
      title: '藍膠尤加利',
      link: '/other',
      img: '/other-product/product1.webp',
    },
    {
      id: 2,
      title: '乳香',
      link: '/other',
      img: '/other-product/product2.webp',
    },
    {
      id: 3,
      title: '喜馬拉雅天竺葵',
      link: '/other',
      img: '/other-product/product3.webp',
    },
    {
      id: 4,
      title: 'NAZO年度限定開運香氛 - 開門紅',
      link: '/other',
      img: '/other-product/product4.webp',
    },
  ];
}
