import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Sidenav } from './sidenav/sidenav';
import { ProductList } from './product-list/product-list';
import { OtherProducts } from './other-products/other-products';
import { Footer } from './footer/footer';
import { Crumb } from './crumb/crumb';
import { SmallScreenSorting } from './small-screen-sorting/small-screen-sorting';

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Header,
    Sidenav,
    ProductList,
    OtherProducts,
    Footer,
    Crumb,
    SmallScreenSorting,
  ],
  template: `
    <app-header />
    <app-crumb />
    <div
      class="mx-auto media-screen-87.5rem:max-w-1400 media-screen-75rem:max-w-1200 media-screen-62rem:max-w-992 md:max-w-3xl media-screen-36rem:max-w-xl px-4 flex flex-col md:flex-row gap-12"
    >
      <app-small-screen-sorting class="md:hidden" />
      <app-sidenav class="md:w-1/4 md:block hidden" />
      <app-product-list class="md:w-3/4" />
    </div>
    <app-other-products />
    <app-footer />
  `,
  styles: ``,
})
export class App {
  protected readonly title = signal('nazo-new');
}
