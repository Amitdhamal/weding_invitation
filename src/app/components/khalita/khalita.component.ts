import { Component, ElementRef, ViewChild } from '@angular/core';
import { WEDDING } from '../../config';
import { SectionTitleComponent } from '../section-title/section-title.component';

const REVEAL_HEIGHT = 318;
const PULL_THRESHOLD = REVEAL_HEIGHT * 0.35;

@Component({
  selector: 'app-khalita',
  standalone: true,
  imports: [SectionTitleComponent],
  templateUrl: './khalita.component.html',
  styleUrls: ['./khalita.component.scss'],
})
export class KhalitaComponent {
  @ViewChild('khalitaSection') private khalitaSection?: ElementRef<HTMLElement>;

  readonly dateTime = WEDDING.date;
  private readonly weddingDate = new Date(WEDDING.date);
  readonly weekday = this.formatDate({ weekday: 'long' });
  readonly day = this.formatDate({ day: 'numeric' });
  readonly month = this.formatDate({ month: 'long' });
  readonly year = this.formatYear();
  readonly time = this.formatTime();

  pullHeight = 0;
  isDragging = false;
  isRevealed = false;

  private pointerId: number | null = null;
  private startY = 0;
  private startHeight = 0;
  private movedDuringPull = false;
  private suppressClick = false;

  get tasselTop(): number {
    return 18 + this.pullHeight;
  }

  startPull(event: PointerEvent): void {
    if (this.isRevealed || !event.isPrimary || (event.pointerType === 'mouse' && event.button !== 0)) {
      return;
    }

    event.preventDefault();
    this.isDragging = true;
    this.pointerId = event.pointerId;
    this.startY = event.clientY;
    this.startHeight = this.pullHeight;
    this.movedDuringPull = false;
    this.suppressClick = false;
    (event.currentTarget as HTMLButtonElement).setPointerCapture(event.pointerId);
  }

  movePull(event: PointerEvent): void {
    if (!this.isDragging || this.pointerId !== event.pointerId) {
      return;
    }

    const distance = event.clientY - this.startY;
    if (Math.abs(distance) > 4) {
      this.movedDuringPull = true;
    }
    this.setPullHeight(this.startHeight + distance);
  }

  endPull(event: PointerEvent): void {
    if (!this.isDragging || this.pointerId !== event.pointerId) {
      return;
    }

    this.isDragging = false;
    this.pointerId = null;
    if (this.pullHeight >= PULL_THRESHOLD) {
      this.reveal();
      return;
    }

    this.setPullHeight(0);
    if (this.movedDuringPull) {
      this.suppressClick = true;
      setTimeout(() => this.suppressClick = false);
    }
  }

  cancelPull(event: PointerEvent): void {
    if (this.pointerId !== event.pointerId) {
      return;
    }

    this.isDragging = false;
    this.pointerId = null;
    this.setPullHeight(0);
  }

  handleClick(): void {
    if (this.suppressClick) {
      this.suppressClick = false;
      return;
    }
    this.reveal();
  }

  handleKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowDown' && !this.isRevealed) {
      event.preventDefault();
      this.reveal();
    }
  }

  private setPullHeight(height: number): void {
    this.pullHeight = Math.max(0, Math.min(REVEAL_HEIGHT, height));
  }

  private reveal(): void {
    if (this.isRevealed) {
      return;
    }
    this.isRevealed = true;
    this.isDragging = false;
    this.pointerId = null;
    this.setPullHeight(REVEAL_HEIGHT);

    const section = this.khalitaSection?.nativeElement;
    if (section) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth';
      requestAnimationFrame(() => {
        const { top, height } = section.getBoundingClientRect();
        const centeredTop = window.scrollY + top - (window.innerHeight - height) / 2;
        window.scrollTo({ top: Math.max(0, centeredTop + 110), behavior });
      });
    }
  }

  private formatDate(options: Intl.DateTimeFormatOptions): string {
    const formatted = new Intl.DateTimeFormat('mr-IN', {
      ...options,
      timeZone: 'Asia/Kolkata',
      numberingSystem: 'deva',
    }).format(this.weddingDate);
    return options.day ? this.toDevanagari(formatted) : formatted;
  }

  private formatYear(): string {
    const year = new Intl.DateTimeFormat('en', {
      year: 'numeric',
      timeZone: 'Asia/Kolkata',
    }).format(this.weddingDate);
    return this.toDevanagari(year);
  }

  private formatTime(): string {
    const parts = new Intl.DateTimeFormat('en-GB', {
      hour: 'numeric',
      minute: '2-digit',
      hourCycle: 'h23',
      timeZone: 'Asia/Kolkata',
    }).formatToParts(this.weddingDate);
    const hourPart = parts.find(part => part.type === 'hour')?.value;
    const minutePart = parts.find(part => part.type === 'minute')?.value;
    if (!hourPart || !minutePart) {
      throw new Error('Could not format the wedding time.');
    }

    const hour = Number(hourPart);
    const period = hour < 4 || hour >= 20
      ? 'रात्री'
      : hour < 6
        ? 'पहाटे'
        : hour < 12
          ? 'सकाळी'
          : hour < 16
            ? 'दुपारी'
            : 'सायंकाळी';
    const displayHour = hour % 12 || 12;
    return `${period} ${this.toDevanagari(String(displayHour))}:${this.toDevanagari(minutePart)} वा.`;
  }

  private toDevanagari(value: string): string {
    return value.replace(/[0-9]/g, digit =>
      String.fromCharCode(0x0966 + Number(digit)),
    );
  }
}
