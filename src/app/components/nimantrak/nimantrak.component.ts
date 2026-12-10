import { Component } from '@angular/core';
import { WEDDING } from '../../config';
import { SectionTitleComponent } from '../section-title/section-title.component';

@Component({
  selector: 'app-nimantrak',
  standalone: true,
  imports: [SectionTitleComponent],
  templateUrl: './nimantrak.component.html',
  styleUrls: ['./nimantrak.component.scss'],
})
export class NimantrakComponent {
  contactPeople = WEDDING.contactPeople;

  whatsappHref(phone: string): string {
    const digits = phone.replace(/\D/g, '');
    return `https://wa.me/${digits.length === 10 ? `91${digits}` : digits}`;
  }
}
