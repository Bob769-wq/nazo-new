import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
interface FooterList {
  id: number;
  title: string;
  link: string;
  children?: FooterList[];
  isExpanded?: boolean;
}
@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <div class="bg-footer-bg py-4">
      <div class="media-screen-87.5rem:max-w-1400 media-screen-75rem:max-w-1200 media-screen-62rem:max-w-992 md:max-w-3xl media-screen-36rem:max-w-xl mx-auto px-4">
        <div class="flex flex-col md:flex-row">
          <div class="md:w-1/6 px-4">
            <div class="flex justify-between md:block text-white">
            <h3 class="text-white font-bold">關於我們</h3>
              <span class="text-base md:hidden cursor-pointer">+</span>
            </div>
            <div class="bg-white h-0.5 w-8 md:block hidden"></div>
            <ul class="mt-4 flex flex-col gap-1 invisible md:visible">
              @for (item of aboutItem; track item.id) {
                <li class="text-white">
                  <a [routerLink]="item.link" class="hover:text-tag-bg">{{ item.title }}</a>
                </li>
              }
            </ul>
            <ul class="md:flex text-white gap-2 mt-4 hidden">
              <li><a href="/"><i class="fa-brands fa-square-facebook fa-2xl" style="color: currentColor;"></i></a></li>
              <li><a href="/"><i class="fa-brands fa-square-instagram fa-2xl" style="color: currentColor;"></i></a></li>
              <li><a href="/"><i class="fa-brands fa-youtube fa-2xl" style="color: currentColor;"></i></a></li>
              <li><a href="/"><i class="fa-brands fa-line fa-2xl" style="color: currentColor;"></i></a></li>
            </ul>
          </div>
          <div class="md:w-1/6 px-4">
            <div class="flex justify-between md:block text-white">
            <h3 class="text-white font-bold">購物須知</h3>
              <span class="text-base md:hidden cursor-pointer">+</span>
          </div>
            <div class="bg-white h-0.5 w-8 md:block hidden"></div>
            <ul class="mt-4 flex flex-col gap-1 invisible md:visible">
              @for (item of noticeItem; track item.id) {
                <li class="text-white">
                  <a [routerLink]="item.link" class="hover:text-tag-bg">{{ item.title }}</a>
                </li>
              }
            </ul>
          </div>
          <div class="px-4">
            <h3 class="text-white font-bold md:block hidden">NAZO</h3>
            <div class="bg-white h-0.5 w-8 md:block hidden"></div>
            <table class="text-white text-base mt-4">
              <tbody>
              <tr>
                <td>客服信箱：</td>
                <td><a href="mailto:info@nazo.com.tw">info@nazo.com.tw</a> </td>
              </tr>
              <tr>
                <td> LINE &nbsp;&nbsp; ID：</td>
                <td>@nazo</td>
              </tr>
              <tr>
                <td>營業人名稱：</td>
                <td>好樂節文創股份有限公司</td>
              </tr>
              <tr>
                <td>統一編號：</td>
                <td>90630113</td>
              </tr>
              <tr>
                <td>營業時間：</td>
                <td>週一至週五 08:00-12:00 13:00-17:00</td>
              </tr>
              <tr>
                <td></td>
                <td>(中午休息時間12:00-13:00，例假日休息)</td>
              </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
    <div class="bg-copyright-bg py-3">
      <div class="media-screen-87.5rem:max-w-1400 media-screen-75rem:max-w-1200 media-screen-62rem:max-w-992 md:max-w-3xl media-screen-36rem:max-w-xl mx-auto px-4">
        <p class="px-4 text-white">Copyright © 2021 NAZO all rights reserved.</p>
      </div>
    </div>
    <div class="h-mobile-footer-height media-screen-62rem:hidden"></div>
    <div class="fixed bottom-0 left-0 right-0 media-screen-62rem:hidden">
      <div class="bg-mobile-footer py-1.5 px-5 border-t border-t-black flex items-center justify-between">
        <button (click)="toggleMenu()" class="inline-block py-1">
          @if (isMenuOpen()) {
            <i class="fa-solid fa-xmark fa-xl" style="color: currentColor;"></i>
          } @else {
            <i class="fa-solid fa-bars fa-xl" style="color: currentColor;"></i>
          }

        </button>
        <button class="inline-block py-1"><i class="fa-solid fa-magnifying-glass fa-xl" style="color:currentColor;"></i></button>
        <button class="inline-block py-1"><i class="fa-solid fa-heart fa-xl" style="color:currentColor;"></i></button>
        <button class="inline-block py-1"><i class="fa-solid fa-user fa-xl" style="color: currentColor;"></i></button>
      </div>
    </div>

    @if (isMenuOpen()) {
      <div class="fixed top-11 bottom-mobile-footer-height left-0 right-0 bg-white z-[11000] media-screen-62rem:hidden">
        @for (item of menuItem; track item.id) {
          @if (item.children) {
            <div class="border-b px-4 pt-2" [class]="item.isExpanded?'pb-0':'pb-2'">
              <a class="text-lg flex items-center justify-between">
                {{item.title}}
              <span class="pr-1 cursor-pointer" (click)="toggleExpanded(item)"><i class="fa-solid fa-chevron-left fa-xl" style="color: currentColor;"></i></span>
              </a>
              @if (item.isExpanded) {
                @for (child of item.children; track child.id) {
                  <div class="text-lg px-4 py-2 border-b border-b-footer-bg bg-menu-sub-list">{{child.title}}</div>
                }
              }
            </div>

          } @else {
            <a class="inline-block text-lg py-2 px-4">{{item.title}}</a>
          }
        }
      </div>
    }
  `,
  styles: ``,
})
export class Footer {
  isMenuOpen = signal(false);
  toggleMenu() {
    this.isMenuOpen.update((value) => !value);
  }
  toggleExpanded(item: FooterList) {
    if (item.children) {
      item.isExpanded = !item.isExpanded;
    }
  }

  menuItem: FooterList[] = [
    {
      id: 1,
      title: '關於我們',
      link: '/menu',
      isExpanded: false,
      children: [
        { id: 1, title: 'NAZO最新消息', link: '/about' },
        { id: 2, title: 'FAQ 常見問題', link: '/about' },
        { id: 3, title: '社群媒體', link: '/about' },
        { id: 4, title: '退換貨處理', link: '/about' },
        { id: 5, title: '聯絡我們', link: '/about' },
      ],
    },
    {
      id: 2,
      title: '獨家聯名',
      link: '/menu',
      isExpanded: false,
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
      link: '/menu',
      isExpanded: false,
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
      link: '/menu',
      isExpanded: false,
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
      link: '/menu',
      isExpanded: false,
      children: [
        { id: 1, title: '香氛融燭燈', link: '/dropdown' },
        { id: 2, title: '滅燭組', link: '/dropdown' },
      ],
    },
    { id: 1, title: '送禮專區', link: '/menu' },
  ];

  aboutItem: FooterList[] = [
    { id: 1, title: 'NAZO', link: '/about' },
    { id: 2, title: 'NAZO 生活美學', link: '/about' },
    { id: 3, title: '隱私權聲明', link: '/about' },
  ];
  noticeItem: FooterList[] = [
    { id: 1, title: '退換貨處理', link: '/notice' },
    { id: 2, title: '海外訂購', link: '/notice' },
  ];
}
