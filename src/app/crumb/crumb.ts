import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
interface CrumbList {
  id: number;
  title: string;
  link: string;
}
@Component({
  selector: 'app-crumb',
  imports: [RouterLink],
  template: `
    <div
      class="mx-auto media-screen-87.5rem:max-w-1400 media-screen-75rem:max-w-1200 media-screen-62rem:max-w-992 md:max-w-3xl media-screen-36rem:max-w-xl px-4
media-screen-62rem:mt-0 mt-11
"
    >
      <div class="flex items-center gap-4 py-4 ">
        @for (item of crumbItems; track item.id; let i = $index) {
          @if (i === 0) {
            <div class="flex items-center gap-2 font-bold text-list-color">
              <a [routerLink]="item.link" class="hover:text-black">
                <span>{{ item.title }}</span>
              </a>
              <span>/</span>
            </div>
          } @else {
            <a class="font-bold">{{ item.title }}</a>
          }
        }
      </div>
    </div>
  `,
  styles: ``,
})
export class Crumb {
  crumbItems: CrumbList[] = [
    { id: 1, title: '首頁 ', link: '/home' },
    { id: 2, title: '獨家聯名', link: '/crumb' },
  ];
}
