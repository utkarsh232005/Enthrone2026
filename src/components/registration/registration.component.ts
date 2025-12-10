import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
  template: `
    <section id="register" class="py-24 bg-black/20 overflow-hidden">
      <div class="container mx-auto px-4 relative">
        
        <!-- Vector Illustration -->
        <div class="absolute bottom-0 -left-16 w-1/3 max-w-[320px] pointer-events-none hidden lg:block opacity-0 animate-slide-in-left" style="animation-delay: 0.3s;">
           <svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
              <g transform="translate(10, 10)">
                <!-- Body -->
                <path d="M 20 150 Q 0 150 0 130 L 0 70 Q 0 50 20 50 L 80 50 L 120 20 L 220 20 L 260 50 L 280 50 Q 300 50 300 70 L 300 130 Q 300 150 280 150 L 20 150 Z" fill="var(--accent-saffron)" stroke-width="4" stroke="var(--bg-dark)"/>
                
                <!-- Roof -->
                <path d="M 20 50 L 120 20 L 220 20 L 260 50 Q 250 40 220 40 L 120 40 Q 90 40 80 50 Z" fill="var(--accent-magenta)"/>
                <rect x="20" y="50" width="260" height="10" fill="var(--accent-teal)"/>

                <!-- Windows -->
                <path d="M 90 50 L 120 25 L 140 25 L 110 50 Z" fill="var(--bg-dark)" opacity="0.7"/>
                <path d="M 150 50 L 180 25 L 200 25 L 170 50 Z" fill="var(--bg-dark)" opacity="0.7"/>

                <!-- Cabin -->
                <rect x="10" y="60" width="130" height="70" fill="var(--bg-dark)" opacity="0.3" rx="10"/>
                <rect x="150" y="60" width="140" height="70" fill="var(--bg-dark)" opacity="0.3" rx="10"/>
                
                <!-- Seat -->
                <rect x="20" y="110" width="110" height="20" fill="var(--accent-magenta)"/>
                
                <!-- Wheels -->
                <circle cx="60" cy="150" r="25" fill="var(--bg-card)" stroke="var(--text-light)" stroke-width="4"/>
                <circle cx="240" cy="150" r="25" fill="var(--bg-card)" stroke="var(--text-light)" stroke-width="4"/>
                <circle cx="60" cy="150" r="10" fill="var(--accent-saffron)"/>
                <circle cx="240" cy="150" r="10" fill="var(--accent-saffron)"/>

                <!-- Headlight -->
                <circle cx="285" cy="80" r="8" fill="white" filter="url(#glow)"/>
              </g>
              <defs>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                </filter>
              </defs>
            </svg>
        </div>

        <div class="text-center mb-16">
          <h2 class="text-6xl md:text-9xl font-bold uppercase text-white/10 font-['Teko',_sans_serif]">
            Register
          </h2>
          <p class="text-[var(--accent-saffron)] font-semibold tracking-widest -mt-4 md:-mt-8 relative z-10 text-sm md:text-base uppercase">
            Register for the Open-Mic Event
          </p>
        </div>
        
        <div class="max-w-xl mx-auto p-8 rounded-lg relative bg-[var(--bg-card)] border border-white/10">
          @if (showSuccess()) {
            <div class="absolute inset-0 bg-[var(--bg-card)] flex flex-col justify-center items-center z-20 rounded-lg" style="animation: fadeInUp 0.5s ease-out;">
              <div class="text-center">
                <svg class="w-16 h-16 text-green-400 mx-auto" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
                <h3 class="text-2xl font-bold text-white mt-4">Registration Confirmed!</h3>
                <p class="text-gray-300 mt-2">Your spot for the Open-Mic event is secured. See you there!</p>
              </div>
            </div>
          }

          <form [formGroup]="registrationForm" (ngSubmit)="onSubmit()" class="space-y-6">
            <!-- Name & Department -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="name" class="block text-sm font-medium text-gray-400 mb-2">Full Name</label>
                <input type="text" id="name" formControlName="name" class="w-full bg-black/20 rounded-md border border-gray-700 p-3 text-gray-200 focus:outline-none focus:border-[var(--accent-saffron)] focus:ring-1 focus:ring-[var(--accent-saffron)] transition-colors" required>
              </div>
              <div>
                <label for="department" class="block text-sm font-medium text-gray-400 mb-2">Department</label>
                <input type="text" id="department" formControlName="department" class="w-full bg-black/20 rounded-md border border-gray-700 p-3 text-gray-200 focus:outline-none focus:border-[var(--accent-saffron)] focus:ring-1 focus:ring-[var(--accent-saffron)] transition-colors" required>
              </div>
            </div>

            <!-- Year & Performance Type -->
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label for="year" class="block text-sm font-medium text-gray-400 mb-2">Year</label>
                <select id="year" formControlName="year" class="w-full bg-black/20 rounded-md border border-gray-700 p-3 text-gray-200 focus:outline-none focus:border-[var(--accent-saffron)] focus:ring-1 focus:ring-[var(--accent-saffron)] transition-colors" required>
                  <option class="bg-[var(--bg-dark)] text-gray-500" value="" disabled>Select your year</option>
                  <option class="bg-[var(--bg-dark)]" value="1">1st Year</option>
                  <option class="bg-[var(--bg-dark)]" value="2">2nd Year</option>
                  <option class="bg-[var(--bg-dark)]" value="3">3rd Year</option>
                  <option class="bg-[var(--bg-dark)]" value="4">4th Year</option>
                </select>
              </div>
              <div>
                <label for="performanceType" class="block text-sm font-medium text-gray-400 mb-2">Performance Type</label>
                <select id="performanceType" formControlName="performanceType" class="w-full bg-black/20 rounded-md border border-gray-700 p-3 text-gray-200 focus:outline-none focus:border-[var(--accent-saffron)] focus:ring-1 focus:ring-[var(--accent-saffron)] transition-colors" required>
                  <option class="bg-[var(--bg-dark)] text-gray-500" value="" disabled>Select a type</option>
                  <option class="bg-[var(--bg-dark)]" value="Singing">Singing</option>
                  <option class="bg-[var(--bg-dark)]" value="Poetry">Poetry</option>
                  <option class="bg-[var(--bg-dark)]" value="Stand-up Comedy">Stand-up Comedy</option>
                  <option class="bg-[var(--bg-dark)]" value="Instrumental">Instrumental</option>
                  <option class="bg-[var(--bg-dark)]" value="Other">Other</option>
                </select>
              </div>
            </div>

            <!-- Performance Description -->
            <div>
              <label for="performanceDescription" class="block text-sm font-medium text-gray-400 mb-2">Tell us about your performance</label>
              <textarea id="performanceDescription" formControlName="performanceDescription" rows="4" class="w-full bg-black/20 rounded-md border border-gray-700 p-3 text-gray-200 focus:outline-none focus:border-[var(--accent-saffron)] focus:ring-1 focus:ring-[var(--accent-saffron)] transition-colors" placeholder="Briefly describe what you will be performing..." required></textarea>
            </div>

            <!-- Script Upload -->
            <div>
              <label for="script" class="block text-sm font-medium text-gray-400 mb-2">Upload Script (Optional)</label>
              <input type="file" id="script" (change)="onFileChange($event)" class="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[var(--accent-teal)] file:text-white hover:file:bg-teal-700 cursor-pointer">
            </div>

            <!-- Submit -->
            <div class="text-center pt-4">
              <button type="submit" [disabled]="registrationForm.invalid" class="w-full md:w-auto px-12 py-4 font-bold text-sm tracking-[0.2em] uppercase transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed bg-[var(--accent-saffron)] hover:bg-yellow-500 text-black rounded-sm hover:animate-jiggle">
                Submit Registration
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegistrationComponent {
  private fb: FormBuilder = inject(FormBuilder);
  showSuccess = signal(false);

  registrationForm = this.fb.group({
    name: ['', Validators.required],
    department: ['', Validators.required],
    year: ['', Validators.required],
    performanceType: ['', Validators.required],
    performanceDescription: ['', Validators.required],
    script: new FormControl<File | null>(null)
  });

  onFileChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length) {
      const file = input.files[0];
      this.registrationForm.patchValue({
        script: file
      });
    }
  }

  onSubmit() {
    if (this.registrationForm.valid) {
      // In a real app, you would handle the file upload here.
      // For this example, we'll just log the form data.
      const formData = new FormData();
      Object.keys(this.registrationForm.controls).forEach(key => {
        const control = this.registrationForm.get(key);
        if (control) {
          formData.append(key, control.value);
        }
      });

      console.log('Form Submitted!', this.registrationForm.value);
      this.showSuccess.set(true);

      // Reset form and hide success message after a delay
      setTimeout(() => {
        this.registrationForm.reset({ year: '', performanceType: '' });
        this.showSuccess.set(false);
      }, 4000);
    }
  }
}