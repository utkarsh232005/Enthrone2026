import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { ScrollAnimationDirective } from '../../directives/scroll-animation.directive';
import { SafeHtmlPipe } from '../../pipes/safe-html.pipe';

interface EventDetail {
  time: string;
  name: string;
  description: string;
  icon: string;
}

interface DaySchedule {
  day: number;
  title: string;
  date: string;
  events: EventDetail[];
}

@Component({
  selector: 'app-schedule',
  standalone: true,
  imports: [ScrollAnimationDirective, SafeHtmlPipe],
  template: `
    <section id="schedule" class="py-24 overflow-hidden">
      <div class="container mx-auto px-4">
        <div class="text-center mb-20">
          <h2 class="text-6xl md:text-8xl font-bold uppercase leading-[0.9] text-white font-['Teko',_sans_serif]">
            Event Journey
          </h2>
          <p class="mt-4 text-lg leading-6 text-[var(--text-muted)]">3 Days of Innovation & Culture</p>
        </div>
        
        <div appScrollAnimation class="relative wrap overflow-hidden p-10">
          <!-- Vertical Line -->
          <div class="absolute h-full border border-dashed border-white/10 top-0" style="left: 50%"></div>
          <!-- Animated Drawing Line -->
          <div class="line-to-draw absolute h-full border-2 border-[var(--accent-saffron)] top-0" style="left: 50%"></div>

          @for (day of schedule(); track day.day; let i = $index) {
            <!-- Right Timeline Block -->
            @if (i % 2 === 0) {
              <div class="mb-8 flex justify-between items-center w-full right-timeline">
                <div class="order-1 w-5/12"></div>
                <div class="z-20 flex items-center order-1 bg-[var(--accent-magenta)] shadow-xl w-12 h-12 md:w-14 md:h-14 rounded-full">
                  <h1 class="mx-auto font-bold text-2xl md:text-3xl text-white font-['Teko',_sans_serif]">D{{ day.day }}</h1>
                </div>
                <div 
                  appScrollAnimation 
                  (click)="toggleDay(day.day)"
                  class="animate-on-scroll order-1 bg-[var(--bg-card)] border-l-4 border-[var(--accent-magenta)] rounded-lg w-5/12 px-6 py-4 shadow-lg cursor-pointer transition-all duration-300 hover:shadow-2xl hover:border-[var(--accent-saffron)]">
                  
                  <span class="text-sm font-semibold text-[var(--accent-saffron)] uppercase tracking-wider">{{ day.date }}</span>
                  <h3 class="mb-3 font-bold text-white text-xl">{{ day.title }}</h3>
                  
                  <ul class="space-y-4 text-sm leading-snug tracking-wide text-gray-300">
                    @for(event of day.events; track event.name) {
                      <li class="flex items-start">
                        <div class="flex-shrink-0 h-6 w-6 mr-3 text-[var(--accent-magenta)]" [innerHTML]="event.icon | safeHtml"></div>
                        <span><strong>{{ event.time }}:</strong> {{ event.name }}</span>
                      </li>
                    }
                  </ul>

                  <!-- Expandable Details -->
                  <div class="expand-container" [class.expanded]="expandedDay() === day.day">
                    <div class="pt-4 border-t border-white/10 mt-4">
                      @for(event of day.events; track event.name) {
                        <p class="text-sm text-gray-400 mb-2">
                          <strong>{{ event.name }}:</strong> {{ event.description }}
                        </p>
                      }
                    </div>
                  </div>

                  <!-- Toggle Indicator -->
                  <div class="mt-4 text-center">
                    <div class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--accent-saffron)]">
                      <span>{{ expandedDay() === day.day ? 'Show Less' : 'Show Details' }}</span>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transition-transform duration-300" [class.rotate-180]="expandedDay() === day.day" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </div>
                  </div>

                </div>
              </div>
            } @else {
              <!-- Left Timeline Block -->
              <div class="mb-8 flex justify-between flex-row-reverse items-center w-full left-timeline">
                <div class="order-1 w-5/12"></div>
                <div class="z-20 flex items-center order-1 bg-[var(--accent-teal)] shadow-xl w-12 h-12 md:w-14 md:h-14 rounded-full">
                   <h1 class="mx-auto font-bold text-2xl md:text-3xl text-white font-['Teko',_sans_serif]">D{{ day.day }}</h1>
                </div>
                <div 
                  appScrollAnimation 
                  (click)="toggleDay(day.day)"
                  class="animate-on-scroll order-1 bg-[var(--bg-card)] border-l-4 border-[var(--accent-teal)] rounded-lg w-5/12 px-6 py-4 shadow-lg cursor-pointer transition-all duration-300 hover:shadow-2xl hover:border-[var(--accent-saffron)]">
                  
                  <span class="text-sm font-semibold text-[var(--accent-saffron)] uppercase tracking-wider">{{ day.date }}</span>
                  <h3 class="mb-3 font-bold text-white text-xl">{{ day.title }}</h3>
                  
                  <ul class="space-y-4 text-sm leading-snug tracking-wide text-gray-300">
                    @for(event of day.events; track event.name) {
                      <li class="flex items-start">
                        <div class="flex-shrink-0 h-6 w-6 mr-3 text-[var(--accent-teal)]" [innerHTML]="event.icon | safeHtml"></div>
                        <span><strong>{{ event.time }}:</strong> {{ event.name }}</span>
                      </li>
                    }
                  </ul>

                  <!-- Expandable Details -->
                  <div class="expand-container" [class.expanded]="expandedDay() === day.day">
                    <div class="pt-4 border-t border-white/10 mt-4">
                      @for(event of day.events; track event.name) {
                        <p class="text-sm text-gray-400 mb-2">
                          <strong>{{ event.name }}:</strong> {{ event.description }}
                        </p>
                      }
                    </div>
                  </div>

                  <!-- Toggle Indicator -->
                  <div class="mt-4 text-center">
                    <div class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[var(--accent-saffron)]">
                      <span>{{ expandedDay() === day.day ? 'Show Less' : 'Show Details' }}</span>
                      <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4 transition-transform duration-300" [class.rotate-180]="expandedDay() === day.day" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" /></svg>
                    </div>
                  </div>

                </div>
              </div>
            }
          }
        </div>
      </div>
    </section>
  `,
  styles: [`
    /* Small screen timeline alignment */
    @media (max-width: 768px) {
      .right-timeline, .left-timeline {
        justify-content: start;
        flex-direction: row !important;
      }
      .right-timeline > div:first-child, .left-timeline > div:first-child {
        display: none;
      }
      .right-timeline > div:last-child, .left-timeline > div:last-child {
        width: calc(100% - 4rem);
        margin-left: 1rem;
      }
      .z-20 {
        transform: translateX(-50%);
        order: 0 !important;
      }
      div.absolute {
        left: 28px !important;
      }
    }

    /* Expand/Collapse Animation */
    .expand-container {
      display: grid;
      grid-template-rows: 0fr;
      transition: grid-template-rows 0.5s ease-in-out;
    }
    .expand-container > div {
      overflow: hidden;
    }
    .expand-container.expanded {
      grid-template-rows: 1fr;
    }
    .rotate-180 {
      transform: rotate(180deg);
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ScheduleComponent {
  expandedDay = signal<number | null>(null);

  toggleDay(dayNumber: number): void {
    this.expandedDay.update(current => (current === dayNumber ? null : dayNumber));
  }

  schedule = signal<DaySchedule[]>([
    {
      day: 1,
      title: 'Competition Day',
      date: 'Monday, October 28th',
      events: [
        { 
          time: '10:00 AM',
          name: 'Mr. & Ms. Enthrone Evaluation', 
          description: 'Initial rounds where participants showcase their talent and personality, judged by the committee.', 
          icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M11.48 3.499a.562.562 0 0 1 1.04 0l2.125 5.111a.563.563 0 0 0 .475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 0 0-.182.557l1.285 5.385a.562.562 0 0 1-.84.61l-4.725-2.885a.562.562 0 0 0-.586 0L6.982 20.54a.562.562 0 0 1-.84-.61l1.285-5.386a.562.562 0 0 0-.182-.557l-4.204-3.602a.562.562 0 0 1 .321-.988l5.518-.442a.563.563 0 0 0 .475-.345L11.48 3.5Z" /></svg>'
        },
        { 
          time: '01:00 PM',
          name: 'Tug of War', 
          description: 'The ultimate test of strength and teamwork between the sections. Brute force meets strategy.', 
          icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.82m5.84-2.56a16.5 16.5 0 0 0-5.84-2.56m0-2.56a16.5 16.5 0 0 1 5.84-2.56m-8.48 12.12A6 6 0 0 1 6.728 2.56v4.82m-5.84 2.56a16.5 16.5 0 0 0 5.84 2.56m0 2.56a16.5 16.5 0 0 1-5.84 2.56M12 12a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" /></svg>'
        },
        { 
          time: '03:00 PM',
          name: 'Treasure Hunt', 
          description: 'Follow the cryptic clues, solve the challenging riddles, and race to find the hidden prize.', 
          icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" /></svg>'
        },
      ]
    },
    {
      day: 2,
      title: 'Traditional Day',
      date: 'Tuesday, October 29th',
      events: [
        { 
          time: 'All Day',
          name: 'Traditional Attire Showcase', 
          description: 'Celebrate cultural diversity as students don beautiful and vibrant traditional wear from various regions.', 
          icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" /></svg>'
        },
        { 
          time: '02:00 PM',
          name: 'Jamming Session', 
          description: 'An electrifying session featuring live music performances by talented student bands and solo artists.', 
          icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M9 9l10.5-3m0 6.553v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 1 1-.99-3.467l2.31-.66a2.25 2.25 0 0 0 1.632-2.163Zm0 0V2.25L9 5.25v10.303m0 0v3.75a2.25 2.25 0 0 1-1.632 2.163l-1.32.377a1.803 1.803 0 0 1-.99-3.467l2.31-.66A2.25 2.25 0 0 0 9 15.553Z" /></svg>'
        },
        { 
          time: '04:00 PM',
          name: 'Open-Mic', 
          description: 'A platform for expression. Poetry, stand-up, storytelling, and more - the stage is yours!', 
          icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m12 0v-1.5a6 6 0 0 0-6-6v0a6 6 0 0 0-6 6v1.5m6 7.5v3.75m-3.75-10.5a4.5 4.5 0 1 1 9 0M12 12.75h.008v.008H12v-.008Z" /></svg>'
        },
      ]
    },
    {
      day: 3,
      title: 'Culture Night',
      date: 'Wednesday, October 30th',
      events: [
        { 
          time: '06:00 PM',
          name: 'Grand Finale Performances', 
          description: 'A spectacular showcase of dance, drama, and music to light up the final night of Enthrone.', 
          icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" /></svg>'
        },
        { 
          time: '08:00 PM',
          name: 'Award Ceremony', 
          description: 'The moment of glory. Crowning the winners of Mr. & Ms. Enthrone and the Best Section Cup.', 
          icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M16.5 18.75h-9a9 9 0 0 0 9 0Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 12.75a7.5 7.5 0 1 1-15 0a7.5 7.5 0 0 1 15 0Z" /><path stroke-linecap="round" stroke-linejoin="round" d="m13.06 4.939 1.193 1.193-1.193 1.193m-2.122 2.122-1.193 1.193 1.193 1.193M10.938 4.939l-1.193 1.193 1.193 1.193m2.122 2.122 1.193 1.193-1.193 1.193M12 3.375a.625.625 0 0 1 .625.625v.008a.625.625 0 0 1-1.25 0v-.008A.625.625 0 0 1 12 3.375Z" /></svg>'
        },
        { 
          time: '08:30 PM',
          name: 'DJ Night', 
          description: 'The final celebration. Dance the night away to electrifying beats and end Enthrone on a high note.', 
          icon: '<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6"><path stroke-linecap="round" stroke-linejoin="round" d="M6.116 3.003a.563.563 0 0 1 .815-.472l11.446 6.204a.563.563 0 0 1 0 .944l-11.446 6.204a.563.563 0 0 1-.815-.472V3.003Z" /><path stroke-linecap="round" stroke-linejoin="round" d="M3 3.375C3 2.905 3.376 2.5 3.857 2.5h16.286c.48 0 .857.405.857.875v18.25c0 .47-.376.875-.857.875H3.857A.875.875 0 0 1 3 21.625V3.375Z" /></svg>'
        },
      ]
    }
  ]);
}