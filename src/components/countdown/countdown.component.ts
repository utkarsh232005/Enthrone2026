import { Component, ChangeDetectionStrategy, OnDestroy, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

@Component({
  selector: 'app-countdown',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if(isLive()) {
      <div class="text-3xl font-bold text-[var(--accent-saffron)] tracking-widest uppercase font-['Teko',_sans-serif]">
        Event is Live!
      </div>
    } @else {
      <div class="flex justify-center items-center gap-4 md:gap-8">
        @for (unit of timeUnits; track unit.label) {
          <div class="text-center">
            <div class="text-5xl md:text-7xl font-bold text-[var(--text-light)] font-['Teko',_sans-serif]">
              {{ timeLeft()[unit.key] | number:'2.0-0' }}
            </div>
            <div class="mt-0 text-sm md:text-base font-semibold uppercase text-[var(--accent-saffron)] tracking-widest">{{ unit.label }}</div>
          </div>
        }
      </div>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CountdownComponent implements OnInit, OnDestroy {
  private readonly eventDate = new Date('2024-10-28T09:00:00');
  private intervalId?: number;

  timeLeft = signal<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  isLive = signal<boolean>(false);
  
  timeUnits = [
    { key: 'days', label: 'Days' },
    { key: 'hours', label: 'Hours' },
    { key: 'minutes', label: 'Minutes' },
    { key: 'seconds', label: 'Seconds' }
  ] as const;


  ngOnInit(): void {
    this.updateTimeLeft();
    this.intervalId = window.setInterval(() => this.updateTimeLeft(), 1000);
  }

  ngOnDestroy(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private updateTimeLeft(): void {
    const now = new Date();
    const difference = this.eventDate.getTime() - now.getTime();

    if (difference <= 0) {
      this.isLive.set(true);
      if (this.intervalId) {
        clearInterval(this.intervalId);
      }
      return;
    }

    this.timeLeft.set({
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60)
    });
  }
}