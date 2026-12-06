import { Component } from '@angular/core';
import { PetalsComponent } from '../components/petals/petals.component';
import { HeroComponent } from '../components/hero/hero.component';
import { InvitationNoteComponent } from '../components/invitation-note/invitation-note.component';
import { CoupleComponent } from '../components/couple/couple.component';
import { EventsComponent } from '../components/events/events.component';
import { LiveStreamComponent } from '../components/live-stream/live-stream.component';
import { GalleryComponent } from '../components/gallery/gallery.component';
import { VenueRsvpComponent } from '../components/venue-rsvp/venue-rsvp.component';
import { SiteFooterComponent } from '../components/site-footer/site-footer.component';
import { CountdownBarComponent } from '../components/countdown-bar/countdown-bar.component';
import { NimantrakComponent } from '../components/nimantrak/nimantrak.component';
import { KhalitaComponent } from '../components/khalita/khalita.component';
@Component({
  selector: 'app-root', standalone: true,
  imports: [PetalsComponent, HeroComponent, InvitationNoteComponent, KhalitaComponent, CoupleComponent, EventsComponent, LiveStreamComponent, GalleryComponent, VenueRsvpComponent, NimantrakComponent, SiteFooterComponent, CountdownBarComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {}
