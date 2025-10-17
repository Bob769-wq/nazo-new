import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
interface PageSize {
  id: number;
  page: number;
}
interface FilterList {
  id: number;
  title: string;
  link: string;
}
interface Products {
  id: number;
  title: string;
  link: string;
  img: string;
  outOfStock?: boolean;
  price: string;
  oldPrice?: string;
  isDiscount?: boolean;
}
interface ButtonList {
  id: number;
  title: number;
}
@Component({
  selector: 'app-product-list',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <div class="bg-black py-3 px-4 my-4 md:block hidden">
      <div class="flex justify-between">
        <form class="flex items-center gap-2" [formGroup]="form">
          <p class="text-white font-bold">每頁數量:</p>
          <div>
            <select formControlName="selectedPageSize" class="py-2 pl-2 rounded min-w-20">
              @for (item of pageSizeOptions; track item.id) {
                <option [ngValue]="item.page">
                  {{ item.page }}
                </option>
              }
            </select>
          </div>
        </form>
        <form class="flex items-center gap-2" [formGroup]="form2">
          <p class="text-white font-bold">篩選:</p>
          <div>
            <select formControlName="selectedFilter" class="py-2 pl-2 rounded min-w-20">
              @for (item of filterItems; track item.id) {
                <option [ngValue]="item.title">
                  {{ item.title }}
                </option>
              }
            </select>
          </div>
        </form>
      </div>
    </div>
    <div class="grid-cols-2 grid media-screen-62rem:grid-cols-3 gap-4 pb-6">
      @for (item of productItem; track item.id) {
        <a [routerLink]="item.link" class="flex flex-col border rounded-xl overflow-hidden group">
          <div class="aspect-[3/4] relative overflow-hidden transition-all duration-500">
            <img
              [src]="item.img"
              class="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
              [alt]="item.title"
            />
            @if (item.outOfStock) {
              <div class="absolute flex gap-2 top-2 left-2 bg-black px-2 py-1 rounded text-white">
                <span
                  ><i class="fa-solid fa-circle-xmark fa-xs" style="color:currentColor;"></i
                ></span>
                <span>售罄</span>
              </div>
            }
            <div
              class="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-500"
            ></div>
            <div
              class="absolute hidden group-hover:flex gap-2 justify-between w-full px-2 bottom-2"
            >
              <a
                routerLink="/check"
                class="flex flex-1 gap-1 justify-center bg-white text-black py-2.5 rounded"
              >
                <span><i class="fa-solid fa-eye fa-xs" style="color:currentColor;"></i></span>
                <span>查看詳情</span>
              </a>
              <a
                routerLink="/buy"
                class="flex flex-1 gap-1 justify-center bg-black text-white py-2.5 rounded"
              >
                <span
                  ><i class="fa-solid fa-bag-shopping fa-xs" style="color: currentColor;"></i
                ></span>
                <span>購買</span>
              </a>
            </div>
          </div>
          <div class="flex flex-col flex-1 p-4">
            <h3 class="font-bold min-h-10 mb-2 text-xs media-screen-87.5rem:text-sm">
              {{ item.title }}
            </h3>
            @if (item.oldPrice) {
              <div class="flex items-center gap-2">
                <div class="font-bold text-xl">{{ item.price }}</div>
                <div class="line-through text-list-color">{{ item.oldPrice }}</div>
              </div>
              <div class="flex w-fit gap-1 bg-tag-bg text-tag-text-color rounded px-2 mt-2">
                <span><i class="fa-solid fa-tag fa-xs" style="color: currentColor;"></i></span>
                <span>省下 $390</span>
              </div>
            } @else {
              <div class="font-bold text-xl mt-auto">{{ item.price }}</div>
            }
          </div>
        </a>
      }
    </div>

    <div class="flex justify-center items-center flex-wrap gap-2 py-4">
      <button disabled class="px-6 py-2 border rounded-lg text-gray-300 bg-gray-50">
        <i class="fa-solid fa-play fa-rotate-180 fa-sm" style="color:currentColor;"></i>
      </button>
      <button disabled class="px-6 py-2 border rounded-lg text-gray-300 bg-gray-50">
        <i class="fa-solid fa-chevron-left fa-sm" style="color: currentColor;"></i>
      </button>
      @for (item of buttonItem; track item.id) {
        @if (item.id === 1) {
          <button class="px-6 py-2 border rounded-lg bg-black text-white">
            {{ item.title }}
          </button>
        } @else {
          <button class="px-6 py-2 border rounded-lg hover:border-black hover:bg-gray-50">
            {{ item.title }}
          </button>
        }
      }
      <span class="px-6 py-2 text-gray-300 bg-gray-50"> ... </span>
      <button class="px-6 py-2 border rounded-lg hover:border-black hover:bg-gray-50">
        <i class="fa-solid fa-chevron-right fa-sm" style="color: currentColor;"></i>
      </button>
      <button class="px-6 py-2 border rounded-lg hover:border-black hover:bg-gray-50">
        <i class="fa-solid fa-play fa-sm" style="color:currentColor;"></i>
      </button>
    </div>
    <div class="flex justify-center items-center py-4">
      <p>第 1 頁，共 7 頁｜共 77 項</p>
    </div>
  `,
  styles: ``,
})
export class ProductList {
  productItem: Products[] = [
    {
      id: 1,
      title: 'TSUTAYA BOOKSTORE聯名 │ 香氛按摩美肌蠟燭 ＃書香裊裊【木質花香調】',
      price: '$2,200',
      link: '/products',
      img: '/products/product1.webp',
    },
    {
      id: 2,
      title: '【限時組合商品】 NAZO │ MyVideo 看《今夜一起為愛鼓掌》聞聯名香氛',
      price: '$990',
      link: '/products',
      img: '/products/product2.webp',
      oldPrice: '1,380',
    },
    {
      id: 3,
      title: '香氛滾珠油 - 今夜一起為愛鼓掌 插畫限定版',
      price: '$1,080',
      link: '/products',
      img: '/products/product3.webp',
    },
    {
      id: 4,
      title: '愛Ｘ愛聯名系列｜董仔＆海力 【商品全套組】',
      price: '$3,780',
      link: '/products',
      img: '/products/product4.webp',
      outOfStock: true,
    },
    {
      id: 5,
      title: '車用擴香｜車震香 【麝香調】',
      price: '$690',
      link: '/products',
      img: '/products/product5.webp',
      outOfStock: true,
    },
    {
      id: 6,
      title: '旋轉香水 ｜微騷香＆事後香 兩入組 【果香調＋木質皮革調】',
      price: '$1,570',
      link: '/products',
      img: '/products/product6.webp',
    },
    {
      id: 7,
      title: '香氛按摩美肌蠟燭 ｜房號530【酒香皮革調】',
      price: '$1,500',
      link: '/products',
      img: '/products/product7.webp',
      outOfStock: true,
    },
    {
      id: 8,
      title: '鬼才之道︱芙瑪琳 香氛蠟燭',
      price: '$790',
      link: '/products',
      img: '/products/product8.webp',
      outOfStock: true,
    },
    {
      id: 9,
      title: '鬼才之道︱香氛片(三入組)',
      price: '$150',
      link: '/products',
      img: '/products/product9.webp',
      outOfStock: true,
    },
    {
      id: 10,
      title: '#26可愛大王 造型香氛蠟燭',
      price: '$2,300',
      link: '/products',
      img: '/products/product10.webp',
    },
    {
      id: 11,
      title: 'NAZO×可愛大王｜#27香香大王 香氛噴霧100ml',
      price: '$650',
      link: '/products',
      img: '/products/product11.webp',
    },
    {
      id: 12,
      title: 'NAZO×可愛大王｜#28雲朵飄飄 香氛噴霧100ml',
      price: '$650',
      link: '/products',
      img: '/products/product12.webp',
    },
  ];

  buttonItem: ButtonList[] = [
    { id: 1, title: 1 },
    { id: 2, title: 2 },
    { id: 3, title: 3 },
  ];

  filterItems: FilterList[] = [
    { id: 1, title: 'Featured', link: '/filter' },
    { id: 2, title: '價格由低至高排序', link: '/filter' },
    { id: 3, title: '價格由高至低排序', link: '/filter' },
    { id: 4, title: '字母A-Z排序', link: '/filter' },
    { id: 5, title: '字母Z-A排序', link: '/filter' },
    { id: 6, title: '日期由舊到新排序', link: '/filter' },
    { id: 7, title: '日期由新到舊排序', link: '/filter' },
    { id: 8, title: '熱賣系列', link: '/filter' },
  ];
  pageSizeOptions: PageSize[] = [
    { id: 1, page: 6 },
    { id: 2, page: 9 },
    { id: 3, page: 12 },
  ];
  fb = inject(NonNullableFormBuilder);
  form = this.fb.group({
    selectedPageSize: [this.pageSizeOptions[2].page],
  });
  form2 = this.fb.group({
    selectedFilter: [this.filterItems[0].title],
  });
}
