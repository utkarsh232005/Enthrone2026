import { Component, ChangeDetectionStrategy, inject, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventStateService } from '../../services/event-state.service';

@Component({
  selector: 'app-leaderboard',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen py-32 bg-cover bg-center">
      <div class="container mx-auto px-4">
        <header class="relative text-center mb-20">
          <h2 class="text-8xl md:text-[150px] font-black uppercase text-white/5 font-['Teko',_sans_serif] absolute -top-10 md:-top-16 left-1/2 -translate-x-1/2 w-full select-none pointer-events-none">
            LEADERBOARD
          </h2>
          <h1 class="relative text-5xl md:text-7xl font-bold uppercase text-white font-['Teko',_sans_serif] animate-fade-in-up">
            Live Leaderboard
          </h1>
          <p class="relative mt-2 text-lg text-[var(--text-muted)] animate-fade-in-up" style="animation-delay: 0.2s;">
            Witness the competition unfold in real-time.
          </p>
        </header>

        <main class="max-w-4xl mx-auto">
          <!-- Tabs -->
          <div class="flex justify-center mb-12 animate-fade-in-up" style="animation-delay: 0.4s;">
            <div class="bg-black/20 p-2 rounded-full border border-white/10 flex gap-2">
              <button
                (click)="activeTab.set('section')"
                class="px-6 py-2 text-sm font-bold uppercase tracking-widest rounded-full transition-colors duration-300"
                [class.bg-[var(--accent-saffron)]]="activeTab() === 'section'"
                [class.text-black]="activeTab() === 'section'"
                [class.text-[var(--text-muted)]]="activeTab() !== 'section'"
                [class.hover:bg-white/5]="activeTab() !== 'section'"
              >
                Best Section
              </button>
              <button
                (click)="activeTab.set('participant')"
                class="px-6 py-2 text-sm font-bold uppercase tracking-widest rounded-full transition-colors duration-300"
                [class.bg-[var(--accent-saffron)]]="activeTab() === 'participant'"
                [class.text-black]="activeTab() === 'participant'"
                [class.text-[var(--text-muted)]]="activeTab() !== 'participant'"
                [class.hover:bg-white/5]="activeTab() !== 'participant'"
              >
                Mr. & Ms. Enthrone
              </button>
            </div>
          </div>

          <!-- Content -->
          <div class="animate-fade-in-up" style="animation-delay: 0.6s;">
            @if (activeTab() === 'section') {
              <div class="space-y-4">
                @for(section of sortedSections(); track section.name; let i = $index) {
                  <div class="flex items-center bg-[var(--bg-card)]/80 backdrop-blur-sm p-4 rounded-xl border border-white/10 shadow-lg transition-all duration-300 hover:border-[var(--accent-saffron)]/50 hover:-translate-y-1">
                    <div class="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full mr-4 border-2" [style.border-color]="getRankColor(i)">
                        <span class="text-2xl md:text-3xl font-bold font-['Teko',_sans_serif]" [style.color]="getRankColor(i)">{{ i + 1 }}</span>
                    </div>
                    <div class="flex-grow">
                      <h3 class="text-lg md:text-xl font-bold text-white tracking-wide">{{ section.name }}</h3>
                    </div>
                    <div class="text-2xl md:text-3xl font-bold text-[var(--accent-saffron)] font-['Teko',_sans_serif] tracking-wider">{{ section.points }} pts</div>
                  </div>
                }
              </div>
            } @else {
              <div class="space-y-4">
                @for(participant of sortedParticipants(); track participant.id; let i = $index) {
                  <div class="flex items-center bg-[var(--bg-card)]/80 backdrop-blur-sm p-4 rounded-xl border border-white/10 shadow-lg transition-all duration-300 hover:border-[var(--accent-saffron)]/50 hover:-translate-y-1">
                     <div class="flex items-center justify-center w-12 h-12 md:w-16 md:h-16 rounded-full mr-4 border-2" [style.border-color]="getRankColor(i)">
                        <span class="text-2xl md:text-3xl font-bold font-['Teko',_sans_serif]" [style.color]="getRankColor(i)">{{ i + 1 }}</span>
                     </div>
                     <div class="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover mr-4 border-2 bg-[var(--accent-teal)] flex items-center justify-center" [style.border-color]="getRankColor(i) + '80'">
                        <span class="text-xl font-bold text-white font-['Teko',_sans_serif]">{{ getInitials(participant.name) }}</span>
                     </div>
                     <div class="flex-grow">
                       <h3 class="text-lg md:text-xl font-bold text-white tracking-wide">{{ participant.name }}</h3>
                       <p class="text-sm text-[var(--text-muted)]">{{ participant.section }}</p>
                     </div>
                     <div class="text-2xl md:text-3xl font-bold text-[var(--accent-saffron)] font-['Teko',_sans_serif] tracking-wider">{{ participant.points }} pts</div>
                  </div>
                }
              </div>
            }
          </div>
        </main>
      </div>
    </div>
  `,
  styles: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LeaderboardComponent {
  private eventStateService = inject(EventStateService);
  activeTab = this.eventStateService.activeTab;

  sortedSections = computed(() => 
    [...this.eventStateService.sections()].sort((a, b) => b.points - a.points)
  );
  
  sortedParticipants = computed(() => 
    [...this.eventStateService.participants()].sort((a, b) => b.points - a.points)
  );

  getRankColor(index: number): string {
    if (index === 0) return 'var(--accent-saffron)';
    if (index === 1) return '#C0C0C0'; // Silver
    if (index === 2) return '#CD7F32'; // Bronze
    return 'var(--accent-teal)';
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }
}
