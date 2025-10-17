import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgClass } from '@angular/common';
interface SideList {
  id: number;
  title: string;
  link: string;
  children?: SideList[];
  isExpanded?: boolean;
}
@Component({
  selector: 'app-sidenav',
  imports: [RouterLink, NgClass],
  template: `
    <div>
      <h3 class="text-list-color font-bold border-b-2 border-b-list-color py-2 mb-4">分類</h3>
      <ul>
        @for (item of sideItems; track item.id; let i = $index; let last = $last) {
          <li
            class="py-5 flex flex-col border-b justify-between"
            [ngClass]="{
              'border-none': last,
              'text-black, font-bold': i === 0,
              'text-list-color': i !== 0,
              'pb-0': item.isExpanded,
            }"
          >
            @if (item.children) {
              <a class="relative">
                <span>{{ item.title }}</span>
                <span class="absolute right-0 cursor-pointer" (click)="toggleSub(item)">
                  <i class="fa-solid fa-chevron-down fa-xs px-4 py-2" style="color:#888;"></i
                ></span>
              </a>
            } @else {
              <a [routerLink]="item.link">{{ item.title }}</a>
            }
            <ul
              class="overflow-hidden transition-all duration-500 ease-in-out"
              [class]="item.isExpanded ? 'max-h-800' : 'max-h-0'"
              [ngClass]="{ 'pt-4': item.isExpanded }"
            >
              @for (child of item.children; track child.id; let last = $last) {
                <li
                  class="border-b w-full px-4 py-2 cursor-pointer font-normal text-list-color"
                  [class]="last ? 'border-b-0' : 'border-b'"
                >
                  <a [routerLink]="child.link">{{ child.title }}</a>
                </li>
              }
            </ul>
          </li>
        }
      </ul>
    </div>
  `,
  styles: ``,
})
export class Sidenav {
  toggleSub(item: SideList) {
    if (item.children) {
      item.isExpanded = !item.isExpanded;
    }
  }

  sideItems: SideList[] = [
    {
      id: 1,
      title: '獨家聯名',
      link: '/side',
      children: [
        { id: 1, title: '主理人｜聖元', link: '/sub' },
        { id: 2, title: 'Youtuber｜泰辣', link: '/sub' },
        { id: 3, title: 'Artist｜GEMMA吳映潔', link: '/sub' },
        { id: 4, title: 'Youtuber｜Yoyo＆Danny', link: '/sub' },
        { id: 5, title: 'Podcast｜童話裡都是騙人的', link: '/sub' },
        { id: 6, title: 'Youtuber｜董仔＆海力', link: '/sub' },
        { id: 7, title: 'Podcast｜射後不理', link: '/sub' },
        { id: 8, title: '插畫家｜weiweiboy可愛大王', link: '/sub' },
        { id: 9, title: '飲品聯名｜木衛二', link: '/sub' },
        { id: 10, title: '電影合作｜鬼才之道', link: '/sub' },
        { id: 11, title: '影視合作｜今夜一起為愛鼓掌', link: '/sub' },
        { id: 12, title: 'TSUTAYA BOOKSTORE', link: '/sub' },
        { id: 13, title: 'KOL｜黃尚庭 Vicky老絲', link: '/sub' },
      ],
      isExpanded: true,
    },
    {
      id: 2,
      title: '個人香氛',
      link: '/side',
      children: [
        { id: 1, title: '香氛沐浴 400ml', link: '/sub' },
        { id: 2, title: '淡香精 10ml', link: '/sub' },
        { id: 3, title: '滾珠香氛油 10ml', link: '/sub' },
        { id: 4, title: '波瓶香霧 50ml', link: '/sub' },
        { id: 5, title: '旋轉香水 10ml', link: '/sub' },
      ],
      isExpanded: false,
    },
    {
      id: 3,
      title: '空間香氛',
      link: '/side',
      children: [
        { id: 1, title: '香氛袋', link: '/sub' },
        { id: 2, title: '香薰精油', link: '/sub' },
        { id: 3, title: '居家擴香', link: '/sub' },
        { id: 4, title: '香氛蠟燭', link: '/sub' },
        { id: 5, title: '織品噴霧', link: '/sub' },
        { id: 6, title: '車用擴香', link: '/sub' },
      ],
      isExpanded: false,
    },
    { id: 4, title: '送禮專區', link: '/side', isExpanded: false },
    { id: 5, title: '新品上市', link: '/side', isExpanded: false },
    {
      id: 6,
      title: '活動優惠',
      link: '/side',
      children: [{ id: 1, title: '福利品', link: '/sub' }],
      isExpanded: false,
    },
    {
      id: 7,
      title: '香氛周邊',
      link: '/side',
      children: [
        { id: 1, title: '香氛融燭燈', link: '/sub' },
        { id: 2, title: '滅燭組', link: '/sub' },
      ],
      isExpanded: false,
    },
  ];
}
