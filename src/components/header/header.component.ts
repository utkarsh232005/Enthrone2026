import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  host: {
    '(window:scroll)': 'onWindowScroll()',
  },
  template: `
    <header 
      class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      [class.bg-dark-scrolled]="scrolled() || mobileMenuOpen()">
      <nav class="container mx-auto px-6 py-4 flex justify-between items-center">
        <a routerLink="/" class="font-bold text-3xl tracking-wider text-white cursor-pointer font-['Teko',_sans_serif]">
          ENTHRONE
        </a>
        <div class="hidden md:flex items-center gap-8 text-sm font-bold tracking-widest uppercase">
           <a routerLink="/" fragment="schedule" class="nav-link">Schedule</a>
           <a routerLink="/" fragment="gallery" class="nav-link">Gallery</a>
           <a routerLink="/leaderboard" routerLinkActive="active" class="nav-link">Leaderboard</a>
           <a routerLink="/voting" routerLinkActive="active" class="nav-link">Live Voting</a>
        </div>
        <div>
          <a routerLink="/" fragment="register"
             class="hidden md:inline-block bg-[var(--accent-saffron)] text-black px-8 py-3 text-xs font-bold tracking-widest uppercase hover:bg-yellow-500 transition-all duration-300 cursor-pointer rounded-sm">
            Register
          </a>
          <button (click)="toggleMobileMenu()" class="md:hidden text-white z-50">
            @if (mobileMenuOpen()) {
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" /></svg>
            } @else {
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" /></svg>
            }
          </button>
        </div>
      </nav>
      <!-- Mobile Menu -->
      @if (mobileMenuOpen()) {
        <div class="md:hidden bg-dark-scrolled absolute top-full left-0 w-full flex flex-col items-center gap-6 py-8 text-lg uppercase tracking-widest font-bold animate-fade-in-up" style="animation-duration: 0.3s;">
          <a routerLink="/" fragment="schedule" (click)="mobileMenuOpen.set(false)" class="nav-link">Schedule</a>
          <a routerLink="/" fragment="gallery" (click)="mobileMenuOpen.set(false)" class="nav-link">Gallery</a>
          <a routerLink="/leaderboard" routerLinkActive="active" (click)="mobileMenuOpen.set(false)" class="nav-link">Leaderboard</a>
          <a routerLink="/voting" routerLinkActive="active" (click)="mobileMenuOpen.set(false)" class="nav-link">Live Voting</a>
          <a routerLink="/" fragment="register" (click)="mobileMenuOpen.set(false)"
             class="mt-4 bg-[var(--accent-saffron)] text-black px-10 py-3 text-sm rounded-sm">
            Register
          </a>
        </div>
      }
    </header>
  `,
  styles: [`
    .bg-dark-scrolled {
      background-color: rgba(18, 18, 18, 0.85);
      backdrop-filter: blur(10px);
      -webkit-backdrop-filter: blur(10px);
      border-bottom: 1px solid rgba(244, 196, 48, 0.3);
    }
    .nav-link {
      @apply hover:text-[var(--accent-saffron)] transition-colors;
    }
    .nav-link.active {
      color: var(--accent-saffron);
    }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  scrolled = signal(false);
  mobileMenuOpen = signal(false);

  onWindowScroll() {
    this.scrolled.set(window.scrollY > 50);
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update(v => !v);
  }
}