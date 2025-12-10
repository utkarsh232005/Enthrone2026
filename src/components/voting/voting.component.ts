import { Component, ChangeDetectionStrategy, signal, OnDestroy, OnInit, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EventStateService, Participant } from '../../services/event-state.service';

@Component({
  selector: 'app-voting',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="min-h-screen py-32">
      <div class="container mx-auto px-4">
        <header class="text-center mb-16">
          <h1 class="text-6xl md:text-8xl font-bold uppercase text-white font-['Teko',_sans_serif] animate-fade-in-up">
            Live Voting
          </h1>
          <p class="mt-2 text-lg text-[var(--text-muted)] animate-fade-in-up" style="animation-delay: 0.2s;">
            Cast your vote for Mr. & Ms. Enthrone!
          </p>
        </header>

        <main class="max-w-5xl mx-auto">
          @if (liveVoting()) {
            <!-- Countdown Timer -->
            <div class="mb-8 text-center animate-fade-in-up" style="animation-delay: 0.3s;">
              @if (!isVotingOver()) {
                <div class="inline-block bg-black/20 p-4 rounded-lg border border-white/10">
                  <span class="text-lg font-semibold text-gray-300">Time Remaining:</span>
                  <span class="ml-3 text-2xl md:text-3xl font-bold text-[var(--accent-saffron)] font-['Teko',_sans_serif] tracking-wider">{{ formattedTime() }}</span>
                </div>
              } @else {
                <div class="bg-[var(--bg-card)] p-4 rounded-lg border border-white/10">
                   <h3 class="text-2xl font-bold text-red-500">Voting has ended!</h3>
                </div>
              }
            </div>

            @if(votedFor()) {
              <div class="bg-[var(--bg-card)] p-8 rounded-lg text-center animate-fade-in-up">
                  <svg class="w-16 h-16 text-green-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 '0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
                  <h3 class="text-3xl font-bold text-white mt-4">Thank You for Voting!</h3>
                  <p class="text-gray-300 mt-2">You have cast your vote for <span class="font-bold text-[var(--accent-saffron)]">{{ votedFor()?.name }}</span>.</p>
              </div>
            } @else {
              <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6 animate-fade-in-up" style="animation-delay: 0.4s;">
                  @for(participant of participants(); track participant.id) {
                      <div class="group bg-[var(--bg-card)] rounded-lg p-4 flex flex-col items-center border border-white/10 transition-transform duration-300 hover:-translate-y-2">
                          <!-- Avatar -->
                          <div class="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center bg-[var(--accent-teal)] mb-4 border-4 border-white/20">
                            <span class="text-2xl sm:text-3xl font-bold text-white font-['Teko',_sans_serif]">{{ getInitials(participant.name) }}</span>
                          </div>
                          <!-- Info -->
                          <div class="text-center">
                              <h3 class="text-base sm:text-lg font-bold text-white leading-tight">{{ participant.name }}</h3>
                              <button 
                                  (click)="castVote(participant)"
                                  [disabled]="isVotingOver()"
                                  class="mt-4 w-full px-4 py-2 font-bold text-sm tracking-widest uppercase transition-all duration-300 bg-[var(--accent-saffron)] hover:bg-yellow-500 text-black rounded-sm disabled:opacity-50 disabled:cursor-not-allowed">
                                  VOTE
                              </button>
                          </div>
                      </div>
                  }
              </div>
            }
          } @else {
            <div class="bg-[var(--bg-card)] p-8 rounded-lg text-center animate-fade-in-up">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-16 h-16 text-[var(--accent-saffron)] mx-auto" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
              <h3 class="text-3xl font-bold text-white mt-4">Voting Opens Soon!</h3>
              <p class="text-gray-300 mt-2">Live voting will be live soon. Till then, stay tuned!</p>
            </div>
          }
        </main>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VotingComponent implements OnInit, OnDestroy {
  private eventStateService = inject(EventStateService);
  
  liveVoting = this.eventStateService.liveVoting;
  participants = this.eventStateService.participants;
  votedFor = signal<Participant | null>(null);
  timeLeftInSeconds = signal(120); // 2 minutes

  private intervalId?: number;

  isVotingOver = computed(() => this.timeLeftInSeconds() <= 0);
  
  formattedTime = computed(() => {
    const minutes = Math.floor(this.timeLeftInSeconds() / 60);
    const seconds = this.timeLeftInSeconds() % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  });

  ngOnInit(): void {
    if (this.liveVoting()) {
      this.startTimer();
    }
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  getInitials(name: string): string {
    return name
      .split(' ')
      .map(n => n[0])
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  private startTimer(): void {
    this.clearTimer();
    this.intervalId = window.setInterval(() => {
      this.timeLeftInSeconds.update(t => t - 1);
      if (this.timeLeftInSeconds() <= 0) {
        this.clearTimer();
      }
    }, 1000);
  }

  private clearTimer(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = undefined;
    }
  }
  
  castVote(participant: Participant) {
    if (!this.votedFor() && !this.isVotingOver()) {
      this.votedFor.set(participant);
      this.eventStateService.addVoteToParticipant(participant.id);
      console.log(`Voted for ${participant.name}`);
    }
  }
}
