import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
interface NavList {
  id: number;
  title: string;
  link: string;
  children?: NavList[];
}
@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
    <header
      class="media-screen-62rem:hidden border-b fixed top-0 left-0 right-0 bg-mobile-footer z-[10000]"
    >
      <div class="mx-auto px-4 py-2 flex items-center justify-between">
        <a class="w-52"><img src="/header-logo.svg" class="w-full h-auto" alt="logo" /></a>
        <button>
          <i class="fa-solid fa-cart-shopping fa-xl" style="color: currentColor;"></i>
        </button>
      </div>
    </header>
    <header class="shadow-lg hidden media-screen-62rem:block">
      <div
        class="mx-auto media-screen-87.5rem:max-w-1400 media-screen-75rem:max-w-1200 media-screen-62rem:max-w-992 px-4"
      >
        <div class="p-4 flex items-center justify-between">
          <a routerLink="/">
            <img src="/header-logo.svg" class="w-48" alt="logo" />
          </a>
          <ul class="flex items-center gap-6">
            <li class="cursor-pointer">
              <i class="fa-solid fa-bag-shopping fa-sm" style="color:currentColor;"></i>
            </li>
            <li class="font-bold px-6 py-1 border-l border-r cursor-pointer">
              <span class="inline-block">登入</span>
            </li>
            <li class="scursor-pointer">
              <i class="fa-solid fa-magnifying-glass fa-sm" style="color:currentColor;"></i>
            </li>
          </ul>
        </div>
        <div class="media-screen-62rem:flex justify-center pt-4 hidden">
          <ul class="flex gap-8 font-bold">
            @for (item of navItems; track item.id) {
              @if (item.children) {
                <li class="group/menu relative">
                  <a [routerLink]="item.link" class="flex gap-1 py-4">
                    <span>{{ item.title }}</span>
                    <span
                      ><i class="fa-solid fa-chevron-down fa-2xs" style="color:currentColor;"></i
                    ></span>
                  </a>
                  <div
                    class="z-[10000] absolute top-full left-0  hidden group-hover/menu:flex flex-col"
                  >
                    <div
                      class="bg-white shadow-2xl border border-gray-100 rounded-xl min-w-48 overflow-hidden"
                    >
                      <div class="px-3 py-2 border-b bg-menu-hover border-gray-200">
                        <h4 class="text-center">{{ item.title }}</h4>
                      </div>
                      <ul>
                        @for (child of item.children; track child.id) {
                          <li class="text-center">
                            <a
                              [routerLink]="child.link"
                              class="group/item relative px-3 py-2 text-gray-700 hover:bg-menu-hover hover:text-blue-600 flex justify-center items-center"
                            >
                              <span>{{ child.title }}</span>
                              <span class="absolute opacity-0 group-hover/item:opacity-100 right-1"
                                ><i
                                  class="fa-solid fa-chevron-right fa-2xs"
                                  style="color: currentColor;"
                                ></i
                              ></span>
                            </a>
                          </li>
                        }
                      </ul>
                    </div>
                  </div>
                </li>
              } @else {
                <li>
                  <a [routerLink]="item.link" class="flex py-4">{{ item.title }}</a>
                </li>
              }
            }
          </ul>
        </div>
      </div>
    </header>
  `,
  styles: ``,
})
export class Header {
  navItems: NavList[] = [
    {
      id: 1,
      title: '關於我們',
      link: '/nav',
      children: [
        { id: 1, title: 'NAZO最新消息', link: '/dropdown' },
        { id: 2, title: 'FAQ 常見問題', link: '/dropdown' },
        { id: 3, title: '社群媒體', link: '/dropdown' },
        { id: 4, title: '退換貨處理', link: '/dropdown' },
        { id: 5, title: '聯絡我們', link: '/dropdown' },
      ],
    },
    {
      id: 2,
      title: '獨家聯名',
      link: '/nav',
      children: [
        { id: 1, title: 'TSUTAYA BOOKSTORE', link: '/dropdown' },
        { id: 2, title: '主理人｜聖元', link: '/dropdown' },
        { id: 3, title: 'YouTuber｜董仔＆海力', link: '/dropdown' },
        { id: 4, title: 'YouTuber｜Yoyo＆Danny', link: '/dropdown' },
        { id: 5, title: 'YouTuber｜泰辣', link: '/dropdown' },
        { id: 6, title: 'KOL｜黃尚庭 Vicky 老絲', link: '/dropdown' },
        { id: 7, title: 'Podcast｜射後不理', link: '/dropdown' },
        { id: 8, title: 'Podcast｜童話裡都是騙人的', link: '/dropdown' },
        { id: 9, title: 'Artist｜GEMMA吳映潔', link: '/dropdown' },
        { id: 10, title: '插畫家｜weiweiboy可愛大王', link: '/dropdown' },
        { id: 11, title: '飲品聯名｜木衛二', link: '/dropdown' },
        { id: 12, title: '影視合作｜今夜一起為愛鼓掌', link: '/dropdown' },
        { id: 13, title: '電影合作｜鬼才之道', link: '/dropdown' },
      ],
    },
    {
      id: 3,
      title: '空間香氛',
      link: '/nav',
      children: [
        { id: 1, title: '香氛蠟燭', link: '/dropdown' },
        { id: 2, title: '車用擴香', link: '/dropdown' },
        { id: 3, title: '織品噴霧', link: '/dropdown' },
        { id: 4, title: '香氛袋', link: '/dropdown' },
        { id: 5, title: '香薰精油', link: '/dropdown' },
        { id: 6, title: '居家擴香', link: '/dropdown' },
      ],
    },
    {
      id: 4,
      title: '個人香氛',
      link: '/nav',
      children: [
        { id: 1, title: '旋轉香水 10ml', link: '/dropdown' },
        { id: 2, title: '滾珠香氛油 10ml', link: '/dropdown' },
        { id: 3, title: '淡香精 10ml', link: '/dropdown' },
        { id: 4, title: '波瓶香霧 50ml', link: '/dropdown' },
        { id: 5, title: '香氛沐浴 400ml', link: '/dropdown' },
      ],
    },
    {
      id: 5,
      title: '香氛周邊',
      link: '/nav',
      children: [
        { id: 1, title: '香氛融燭燈', link: '/dropdown' },
        { id: 2, title: '滅燭組', link: '/dropdown' },
      ],
    },
    { id: 6, title: '送禮專區', link: '/nav' },
  ];
}
