import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CountdownComponent } from '../countdown/countdown.component';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CountdownComponent],
  template: `
    <header class="relative h-[100svh] min-h-[650px] md:min-h-[700px] flex flex-col items-center justify-center overflow-hidden px-4 bg-[url('https://picsum.photos/seed/culture/1920/1080')] bg-cover bg-center">
      <div class="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)] via-[var(--bg-dark)]/80 to-transparent"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-[var(--accent-magenta)]/20 via-transparent to-[var(--accent-teal)]/20"></div>

      <div class="relative z-10 text-center flex flex-col items-center w-full max-w-6xl pb-24 md:pb-20">
        
        <!-- Date / Location Badge -->
        <div class="flex items-center gap-4 text-sm md:text-base font-semibold text-[var(--text-light)] tracking-widest uppercase mb-4 bg-black/30 px-4 py-2 rounded-full backdrop-blur-sm border border-white/10 animate-fade-in-up" style="animation-delay: 0.2s;">
          <span>DEPT OF ECS</span>
          <span class="w-2 h-2 bg-[var(--accent-saffron)] rounded-full animate-pulse"></span>
          <span>OCT 28-30</span>
        </div>

        <!-- Main Title -->
        <h1 class="text-[18vw] md:text-[14vw] leading-[0.9] font-black tracking-tighter text-center text-white font-['Teko',_sans_serif] animate-fade-in-up" 
            style="animation-delay: 0.4s; text-shadow: 4px 4px 0px var(--accent-magenta), 8px 8px 0px var(--accent-teal);">
          ENTHRONE
        </h1>
        
        <!-- Subtitle -->
        <p class="mt-6 text-base md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed animate-fade-in-up" style="animation-delay: 0.6s;">
          An immersive odyssey of technology and culture, hosted by the Electrolitz Student Society.
        </p>

        <!-- Countdown -->
        <div class="mt-12 animate-fade-in-up" style="animation-delay: 0.8s;">
           <app-countdown />
        </div>
      </div>

       <!-- Vector Illustration -->
      <div class="absolute bottom-0 right-0 w-2/5 md:w-1/3 lg:w-[320px] pointer-events-none hidden md:block opacity-0 animate-slide-in-right" style="animation-delay: 0.5s;">
        <svg viewBox="0 0 320 420" xmlns="http://www.w3.org/2000/svg" class="drop-shadow-lg">
          <defs>
              <linearGradient id="sariGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" style="stop-color:var(--accent-saffron);stop-opacity:1" />
                  <stop offset="100%" style="stop-color:#FDB813;stop-opacity:1" />
              </linearGradient>
              <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                  <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                  </feMerge>
              </filter>
          </defs>

          <!-- DJ Figure -->
          <g transform="translate(40, 0)">
              <!-- Arm -->
              <path d="M40,200 C 0,230 10,290 50,320" stroke="#c68642" fill="none" stroke-width="20" stroke-linecap="round"/>
              
              <!-- Bangles -->
              <g transform="translate(45, 280) rotate(-15)">
                  <circle cx="0" cy="0" r="12" stroke="var(--accent-magenta)" stroke-width="5" fill="none"/>
                  <circle cx="0" cy="8" r="12" stroke="var(--accent-teal)" stroke-width="5" fill="none"/>
              </g>
              
              <!-- Body -->
              <path d="M120,300 C 80,310 20,260 40,190 L60,160 C70,150 170,150 180,160 L200,190 C 220,260 160,310 120,300 Z" fill="url(#sariGradient)"/>
              
              <!-- Head -->
              <path d="M80,170 C 70,130 170,130 160,170 C 150,200 90,200 80,170 Z" fill="#c68642"/>

              <!-- Hair -->
              <path d="M80,170 C 70,130 90,120 120,120 C 150,120 170,130 160,170 C 140,160 100,160 80,170 Z" fill="#1a1a1a"/>
              
              <!-- Face Features -->
              <path d="M95,165 Q120,160 145,165" stroke="#000" stroke-width="1.5" fill="none" stroke-linecap="round"/>
              <path d="M100,173 Q105,170 110,173" stroke="#000" stroke-width="1.5" fill="none" stroke-linecap="round"/>
              <path d="M130,173 Q135,170 140,173" stroke="#000" stroke-width="1.5" fill="none" stroke-linecap="round"/>
              <path d="M115,185 Q120,190 125,185" stroke="#000" stroke-width="1.5" fill="none" stroke-linecap="round"/>

              <!-- Dupatta/Sari over head -->
              <path d="M70,160 C 40,110 200,110 170,160 L160,170 C 150,130 90,130 80,170 L70,160 Z" fill="url(#sariGradient)" opacity="0.9"/>
              
              <!-- Headphones -->
              <path d="M70,170 C 60,140 180,140 170,170" stroke="var(--bg-card)" stroke-width="10" fill="none" stroke-linecap="round"/>
              <circle cx="70" cy="175" r="18" fill="var(--bg-card)" stroke="var(--accent-teal)" stroke-width="4"/>
              <circle cx="170" cy="175" r="18" fill="var(--bg-card)" stroke="var(--accent-teal)" stroke-width="4"/>
          </g>

          <!-- Turntable -->
          <g transform="translate(0, 310)">
              <rect x="10" y="0" width="300" height="90" rx="15" fill="var(--bg-card)" stroke="var(--text-muted)" stroke-width="2"/>
              <rect x="25" y="15" width="270" height="60" rx="8" fill="var(--bg-dark)"/>
              <circle cx="160" cy="45" r="65" fill="#282828" stroke="#444" stroke-width="1"/>
              <circle cx="160" cy="45" r="22" fill="#505050"/>
              <circle cx="160" cy="45" r="7" fill="var(--accent-saffron)"/>
              <line x1="240" y1="25" x2="280" y2="55" stroke="var(--text-muted)" stroke-width="5" stroke-linecap="round"/>
              <circle cx="290" cy="65" r="6" fill="var(--text-muted)"/>
          </g>

          <!-- Sparkles and decorative elements -->
          <g filter="url(#glow)">
              <path d="M40 80 L 50 100 L 60 80 L 50 60 Z" fill="var(--text-light)" opacity="0.9">
                  <animate attributeName="opacity" values="0.5;1;0.5" dur="4s" repeatCount="indefinite"/>
              </path>
              <path d="M280 120 L 290 140 L 300 120 L 290 100 Z" fill="var(--text-light)" opacity="0.8">
                  <animate attributeName="opacity" values="1;0.5;1" dur="3s" repeatCount="indefinite"/>
              </path>
              <path d="M30 220 L 35 230 L 40 220 L 35 210 Z" fill="var(--text-light)" opacity="0.6"/>
          </g>
        </svg>
      </div>

      <!-- Marquee -->
      <div class="absolute bottom-0 left-0 w-full py-4 bg-[var(--accent-saffron)] text-black z-20 overflow-hidden border-y-2 border-black">
        <div class="flex w-fit" style="animation: marquee 40s linear infinite;">
          <!-- Duplicate content for seamless loop -->
          @for(item of [1,2]; track item) {
            <div class="flex whitespace-nowrap shrink-0">
              @for(item of [1,2,3,4]; track item) {
                <span class="text-3xl md:text-5xl font-bold px-8 flex items-center gap-4 font-['Teko',_sans_serif]">
                  CULTURE NIGHT <span class="text-black/50 text-2xl md:text-4xl">&starf;</span>
                  TRADITIONAL DAY <span class="text-black/50 text-2xl md:text-4xl">&starf;</span>
                  COMPETITION <span class="text-black/50 text-2xl md:text-4xl">&starf;</span>
                </span>
              }
            </div>
          }
        </div>
      </div>
    </header>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class HeroComponent {}