import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { ScrollAnimationDirective } from '../../directives/scroll-animation.directive';
import { CommonModule } from '@angular/common';

interface GalleryImage {
  src: string;
  alt: string;
}

@Component({
  selector: 'app-speakers',
  standalone: true,
  imports: [ScrollAnimationDirective, CommonModule],
  template: `
    <section id="gallery" class="py-24">
      <div class="container mx-auto px-4">
        <div class="text-center mb-16">
          <h2 class="text-6xl md:text-8xl font-bold uppercase leading-[0.9] text-white font-['Teko',_sans_serif]">
            ENTHRONE 2024
          </h2>
          <p class="mt-4 text-lg leading-6 text-[var(--text-muted)]">A Glimpse into the Event Life</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
          @for (image of images(); track image.src) {
            <div class="group relative h-[450px] w-full overflow-hidden border-b border-r border-white/10 bg-black cursor-pointer">
                <!-- Image Background with Zoom -->
                <div class="absolute inset-0 overflow-hidden">
                  <img 
                    [src]="image.src" 
                    [alt]="image.alt" 
                    class="h-full w-full object-cover grayscale transition-all duration-700 ease-in-out group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div class="absolute inset-0 bg-black/40 group-hover:bg-[var(--accent-saffron)]/40 transition-colors duration-500"></div>
                </div>

                <!-- Overlay Info -->
                <div class="absolute inset-0 p-6 flex flex-col justify-end pointer-events-none">
                  <div>
                    <h3 class="font-bold text-3xl uppercase text-white transition-transform duration-300 transform group-hover:-translate-y-1 font-['Teko',_sans_serif] tracking-wide">
                      {{ image.alt }}
                    </h3>
                  </div>
                </div>
            </div>
          }
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SpeakersComponent {
  images = signal<GalleryImage[]>([
    { src: 'https://picsum.photos/seed/event1/400/600', alt: 'Opening Ceremony' },
    { src: 'https://picsum.photos/seed/event2/400/600', alt: 'Live Performances' },
    { src: 'https://picsum.photos/seed/event3/400/600', alt: 'Crowd Moments' },
    { src: 'https://picsum.photos/seed/event4/400/600', alt: 'Competition Finals' },
    { src: 'https://picsum.photos/seed/event5/400/600', alt: 'Cultural Night' },
    { src: 'https://picsum.photos/seed/event6/400/600', alt: 'Jamming Session' },
    { src: 'https://picsum.photos/seed/event7/400/600', alt: 'Award Ceremony' },
    { src: 'https://picsum.photos/seed/event8/400/600', alt: 'Closing Party' },
  ]);
}