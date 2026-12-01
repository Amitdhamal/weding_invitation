import { Component, OnDestroy, OnInit } from '@angular/core';
import { WEDDING } from '../../config';
import { SectionTitleComponent } from '../section-title/section-title.component';

@Component({
  selector: 'app-events', standalone: true, imports: [SectionTitleComponent],
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.scss'],
})
export class EventsComponent implements OnInit, OnDestroy {
  w = WEDDING;
  currentTime = Date.now();
  private timer?: ReturnType<typeof setInterval>;

  ngOnInit(): void {
    this.timer = setInterval(() => {
      this.currentTime = Date.now();
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.timer) {
      clearInterval(this.timer);
    }
  }

  toDevanagari(value: string): string {
    return value.replace(/[0-9]/g, digit => '०१२३४५६७८९'.charAt(Number(digit)));
  }

  eventStatus(event: (typeof WEDDING.events)[number]): 'ongoing' | 'completed' | null {
    const startAt = Date.parse(event.startAt);
    const endAt = Date.parse(event.endAt);
    //console.log(`Event: ${event.name}, Start: ${startAt}, End: ${endAt}, Current: ${this.currentTime}`);
    if (this.currentTime >= startAt && this.currentTime < endAt) {
      return 'ongoing';
    }

    return this.currentTime >= endAt ? 'completed' : null;
  }
}
