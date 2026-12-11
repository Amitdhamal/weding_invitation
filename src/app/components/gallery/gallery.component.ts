import { Component, HostListener} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { WEDDING } from '../../config';
import { SectionTitleComponent } from '../section-title/section-title.component';

type GalleryMedia = { src: string; type: 'image' | 'video' };
type GalleryAlbum = {
  title: string;
  subtitle: string;
  isNewasset: boolean;
  coverTone: 'maroon' | 'amber';
  media: GalleryMedia[];
};

@Component({
  selector: 'app-gallery', standalone: true, imports: [SectionTitleComponent, NgTemplateOutlet],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss'],
})
export class GalleryComponent {
  w = WEDDING;
  albums: GalleryAlbum[] = WEDDING.albums.map((album, index) => ({
    title: album.title,
    subtitle: album.subtitle,
    isNewasset: 'isNewasset' in album && album.isNewasset === true,
    coverTone: index % 2 === 1 ? 'amber' : 'maroon',
    media: [
      ...album.photos.map(src => ({ src, type: 'image' as const })),
      ...album.videos.map(src => ({ src, type: 'video' as const })),
    ],
  }));
  selectedAlbum: GalleryAlbum | null = null;
  selectedMedia: GalleryMedia | null = null;
  isOpen = false;
  isOpening = false;
  currentIndex = 0;
  flipDirection: -1 | 0 | 1 = 0;
  private flipTargetIndex = 0;
  private flipTimer?: ReturnType<typeof setTimeout>;
  private openingTimer?: ReturnType<typeof setTimeout>;
  private returnFocus?: HTMLButtonElement;
  private pageSwipe?: {
    pointerId: number;
    startX: number;
    startY: number;
    mediaTrigger: HTMLButtonElement | null;
  };
  private suppressedClickTrigger?: HTMLButtonElement;

  get media(): GalleryMedia[] {
    return this.selectedAlbum?.media ?? [];
  }

  get currentMedia(): GalleryMedia {
    return this.media[this.currentIndex];
  }

  get targetMedia(): GalleryMedia {
    return this.media[this.flipTargetIndex];
  }

  get leftMedia(): GalleryMedia | null {
    const index = this.flipDirection === 1
      ? this.currentIndex
      : this.flipDirection === -1
        ? this.flipTargetIndex - 1
        : this.currentIndex - 1;
    return index >= 0 ? this.media[index] : null;
  }

  get displayMedia(): GalleryMedia {
    return this.flipDirection === 0 ? this.currentMedia : this.targetMedia;
  }

  get flipFrontMedia(): GalleryMedia {
    return this.flipDirection === 1 ? this.currentMedia : this.targetMedia;
  }

  get flipBackMedia(): GalleryMedia {
    return this.flipDirection === 1 ? this.targetMedia : this.currentMedia;
  }

  get displayedPageNumber(): number {
    return (this.flipDirection === 0 ? this.currentIndex : this.flipTargetIndex) + 1;
  }

  get leftPageNumber(): number {
    return this.flipDirection === 1
      ? this.currentIndex + 1
      : this.flipDirection === -1
        ? this.flipTargetIndex
        : this.currentIndex;
  }

  selectAlbum(album: GalleryAlbum) {
    this.selectedAlbum = album;
    console.log('Selected album:', album);
    this.currentIndex = 0;
    this.scrollToGallery();
  }

  returnToShelf() {
    if (this.openingTimer !== undefined) clearTimeout(this.openingTimer);
    this.openingTimer = undefined;
    this.isOpening = false;
    this.isOpen = false;
    this.selectedAlbum = null;
    this.scrollToGallery();
  }

  private scrollToGallery() {
    document.getElementById('gallery-shelf')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  openAlbum() {
    this.currentIndex = 0;
    if (this.isOpening || this.isOpen) return;
    this.isOpening = true;
    this.openingTimer = setTimeout(() => this.finishOpening(), 760);
  }

  finishOpening() {
    if (!this.isOpening) return;
    if (this.openingTimer !== undefined) clearTimeout(this.openingTimer);
    this.openingTimer = undefined;
    this.isOpening = false;
    this.isOpen = true;
  }

  closeAlbum() {
    if (this.flipDirection === 0) this.isOpen = false;
  }

  turnPage(direction: -1 | 1) {
    if (this.flipDirection !== 0) return;

    const targetIndex = this.currentIndex + direction;
    if (targetIndex < 0 || targetIndex >= this.media.length) return;

    this.flipTargetIndex = targetIndex;
    this.flipDirection = direction;
    this.flipTimer = setTimeout(() => this.finishFlip(), 800);
  }

  startPageSwipe(event: PointerEvent) {
    if (!this.isOpen || this.flipDirection !== 0 || !event.isPrimary || event.button !== 0) return;

    const target = event.target instanceof Element
      ? event.target.closest<HTMLButtonElement>('.media-trigger')
      : null;
    this.pageSwipe = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      mediaTrigger: target,
    };
  }

  @HostListener('document:pointerup', ['$event'])
  finishPageSwipe(event: PointerEvent) {
    const swipe = this.pageSwipe;
    this.pageSwipe = undefined;
    if (!swipe || event.pointerId !== swipe.pointerId || !this.isOpen || this.flipDirection !== 0) return;

    const deltaX = event.clientX - swipe.startX;
    const deltaY = event.clientY - swipe.startY;
    if (Math.abs(deltaX) < 48 || Math.abs(deltaX) < Math.abs(deltaY) * 1.25) return;

    if (swipe.mediaTrigger) {
      this.suppressedClickTrigger = swipe.mediaTrigger;
      setTimeout(() => {
        if (this.suppressedClickTrigger === swipe.mediaTrigger) {
          this.suppressedClickTrigger = undefined;
        }
      });
    }

    this.turnPage(deltaX < 0 ? 1 : -1);
  }

  cancelPageSwipe() {
    this.pageSwipe = undefined;
  }

  finishFlip() {
    if (this.flipDirection === 0) return;
    if (this.flipTimer !== undefined) clearTimeout(this.flipTimer);
    this.flipTimer = undefined;
    this.currentIndex = this.flipTargetIndex;
    this.flipDirection = 0;
  }

  openMedia(media: GalleryMedia, trigger: HTMLButtonElement) {
    if (this.suppressedClickTrigger === trigger) {
      this.suppressedClickTrigger = undefined;
      return;
    }
    this.selectedMedia = media;
    this.returnFocus = trigger;
  }

  closeMedia() {
    this.selectedMedia = null;
    this.returnFocus?.focus();
    this.returnFocus = undefined;
  }

  @HostListener('document:keydown.escape')
  closeOnEscape() {
    if (this.selectedMedia) this.closeMedia();
  }

  hide(e: Event) {
    (e.target as HTMLElement).style.visibility = 'hidden';
  }
}
