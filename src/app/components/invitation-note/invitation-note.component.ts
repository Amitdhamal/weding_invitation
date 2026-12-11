import { Component } from '@angular/core';
import { WEDDING } from '../../config';
import { FeatherComponent } from '../feather/feather.component';
@Component({
  selector: 'app-invitation-note', standalone: true, imports: [FeatherComponent],
  templateUrl: './invitation-note.component.html',
  styleUrls: ['./invitation-note.component.scss'],
})
export class InvitationNoteComponent { w = WEDDING; }
