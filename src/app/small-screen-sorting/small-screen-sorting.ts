import { Component, inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';

interface PageSize {
  id: number;
  page: number;
}
interface FilterList {
  id: number;
  title: string;
  link: string;
}
interface SortList {
  id: number;
  title: string;
  children: SideList[];
  isExpanded: boolean;
}
interface SideList {
  id: number;
  title: string;
  link: string;
  children?: SideList[];
  isExpanded?: boolean;
}
@Component({
  selector: 'app-small-screen-sorting',
  imports: [ReactiveFormsModule, NgClass],
  template: `
    <div class="pt-4 border-b pb-2">
      @for (item of sortItems; track item.id) {
        <div class="flex justify-between items-center">
          <h3 class="font-bold text-base">{{ item.title }}</h3>
          <span (click)="toggleSort(item)" class="cursor-pointer">
            <i class="fa-solid fa-chevron-down fa-xs" style="color: currentColor;"></i>
          </span>
        </div>
        <div
          class="pt-6 flex flex-col gap-2 transition-all duration-500 overflow-hidden"
          [class]="item.isExpanded ? 'max-h-2000' : 'max-h-0'"
        >
          @for (child of item.children; track child.id) {
            <div class="border-l-2 pl-3 border-gray-200">
              <div class="py-4" [ngClass]="{ 'font-bold': child.id === 1 }">
                @if (child.children) {
                  <a class="flex items-center justify-between">
                    <span>{{ child.title }}</span>
                    <span (click)="toggleChild(child)" class="cursor-pointer"
                      ><i class="fa-solid fa-chevron-down fa-xs" style="color: currentColor;"></i
                    ></span>
                  </a>
                } @else {
                  <a>
                    <span>{{ child.title }}</span>
                  </a>
                }
              </div>
              <ul
                class="transition-all duration-500 overflow-hidden"
                [class]="child.isExpanded ? 'max-h-800' : 'max-h-0'"
              >
                @for (grandson of child.children; track grandson.id) {
                  <li class="border-b  p-2 font-normal">{{ grandson.title }}</li>
                }
              </ul>
            </div>
          }
          <div class="bg-black py-3 px-4 mt-2 rounded-md">
            <div class="flex flex-col gap-3">
              <form class="flex justify-between items-center gap-2" [formGroup]="form">
                <p class="text-white font-bold">每頁數量:</p>
                <select formControlName="selectedPageSize" class="py-2 pl-2 rounded min-w-36">
                  @for (item of pageSizeOptions; track item.id) {
                    <option [ngValue]="item.page">
                      {{ item.page }}
                    </option>
                  }
                </select>
              </form>
              <form class="flex justify-between items-center gap-2" [formGroup]="form2">
                <p class="text-white font-bold">篩選:</p>
                <select formControlName="selectedFilter" class="py-2 pl-2 rounded min-w-36">
                  @for (item of filterItems; track item.id) {
                    <option [ngValue]="item.title">
                      {{ item.title }}
                    </option>
                  }
                </select>
              </form>
            </div>
          </div>
        </div>
      }
    </div>
  `,
  styles: ``,
})
export class SmallScreenSorting {
  toggleSort(item: SortList) {
    if (item.children) {
      item.isExpanded = !item.isExpanded;
    }
  }
  toggleChild(child: SideList) {
    if (child.children) {
      child.isExpanded = !child.isExpanded;
    }
  }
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
  sortItems: SortList[] = [
    {
      id: 1,
      title: '商品分類',
      isExpanded: false,
      children: [
        {
          id: 1,
          title: '獨家聯名',
          link: '/sub',
          isExpanded: true,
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
      ],
    },
  ];
}
