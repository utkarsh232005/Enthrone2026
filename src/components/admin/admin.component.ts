import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { EventStateService } from '../../services/event-state.service';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen py-32 bg-cover bg-center">
      <div class="container mx-auto px-4">
        <header class="text-center mb-16">
          <h1 class="text-6xl md:text-8xl font-bold uppercase text-white font-['Teko',_sans_serif] animate-fade-in-up">
            Admin Panel
          </h1>
          <p class="mt-2 text-lg text-[var(--text-muted)] animate-fade-in-up" style="animation-delay: 0.2s;">
            Manage the Enthrone event in real-time.
          </p>
        </header>

        <main class="max-w-4xl mx-auto space-y-12">
          <!-- Live Voting Control -->
          <section class="bg-[var(--bg-card)] p-6 rounded-lg border border-white/10">
            <h2 class="text-2xl font-bold font-['Teko',_sans_serif] tracking-wider text-[var(--accent-saffron)] mb-4">Live Voting Control</h2>
            <div class="flex items-center gap-4">
              <button (click)="toggleVoting()" class="px-6 py-2 font-bold text-sm tracking-widest uppercase transition-colors duration-300 rounded-sm"
                [ngClass]="eventStateService.liveVoting() ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-green-600 hover:bg-green-700 text-white'">
                {{ eventStateService.liveVoting() ? 'STOP VOTING' : 'START VOTING' }}
              </button>
              <span class="font-semibold" [ngClass]="eventStateService.liveVoting() ? 'text-green-400' : 'text-red-400'">
                Current Status: {{ eventStateService.liveVoting() ? 'LIVE' : 'OFFLINE' }}
              </span>
            </div>
          </section>

          <!-- Best Section Cup Points -->
          <section class="bg-[var(--bg-card)] p-6 rounded-lg border border-white/10">
            <h2 class="text-2xl font-bold font-['Teko',_sans_serif] tracking-wider text-[var(--accent-saffron)] mb-4">Best Section Cup Points</h2>
            <form [formGroup]="sectionsForm" (ngSubmit)="updateAllSections()" class="space-y-4">
              @for(section of eventStateService.sections(); track section.name) {
                <div class="grid grid-cols-3 items-center gap-4">
                  <label [for]="'section-' + section.name" class="col-span-1 text-gray-300 font-semibold">{{ section.name }}</label>
                  <input [id]="'section-' + section.name" type="number" [formControlName]="section.name" class="col-span-2 bg-black/20 rounded-md border border-gray-700 p-2 text-gray-200 focus:outline-none focus:border-[var(--accent-saffron)] focus:ring-1 focus:ring-[var(--accent-saffron)]">
                </div>
              }
              <div class="text-right">
                <button type="submit" class="px-6 py-2 font-bold text-sm tracking-widest uppercase bg-[var(--accent-teal)] hover:bg-teal-700 text-white rounded-sm">Update Section Points</button>
              </div>
            </form>
          </section>

          <!-- Mr. & Ms. Enthrone Points -->
          <section class="bg-[var(--bg-card)] p-6 rounded-lg border border-white/10">
            <h2 class="text-2xl font-bold font-['Teko',_sans_serif] tracking-wider text-[var(--accent-saffron)] mb-4">Mr. & Ms. Enthrone Points</h2>
            <form [formGroup]="participantsForm" (ngSubmit)="updateAllParticipants()" class="space-y-4">
              @for(participant of eventStateService.participants(); track participant.id) {
                <div class="grid grid-cols-3 items-center gap-4">
                  <label [for]="'participant-' + participant.id" class="col-span-1 text-gray-300 font-semibold">{{ participant.name }}</label>
                  <input [id]="'participant-' + participant.id" type="number" [formControlName]="participant.id" class="col-span-2 bg-black/20 rounded-md border border-gray-700 p-2 text-gray-200 focus:outline-none focus:border-[var(--accent-saffron)] focus:ring-1 focus:ring-[var(--accent-saffron)]">
                </div>
              }
               <div class="text-right">
                <button type="submit" class="px-6 py-2 font-bold text-sm tracking-widest uppercase bg-[var(--accent-teal)] hover:bg-teal-700 text-white rounded-sm">Update Participant Points</button>
              </div>
            </form>
          </section>

        </main>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminComponent implements OnInit {
  eventStateService = inject(EventStateService);
  private fb = inject(FormBuilder);

  sectionsForm!: FormGroup;
  participantsForm!: FormGroup;

  ngOnInit(): void {
    const sectionControls = this.eventStateService.sections().reduce((acc, section) => {
      acc[section.name] = [section.points];
      return acc;
    }, {} as {[key: string]: any});
    this.sectionsForm = this.fb.group(sectionControls);

    const participantControls = this.eventStateService.participants().reduce((acc, p) => {
      acc[p.id] = [p.points];
      return acc;
    }, {} as {[key: string]: any});
    this.participantsForm = this.fb.group(participantControls);
  }

  toggleVoting(): void {
    this.eventStateService.toggleLiveVoting();
  }

  updateAllSections(): void {
    const formValues = this.sectionsForm.value;
    for (const sectionName in formValues) {
      const points = Number(formValues[sectionName]);
      this.eventStateService.updateSectionPoints(sectionName, points);
    }
    alert('Section points updated!');
  }

  updateAllParticipants(): void {
    const formValues = this.participantsForm.value;
    for (const participantId in formValues) {
       const points = Number(formValues[participantId]);
      this.eventStateService.updateParticipantPoints(Number(participantId), points);
    }
    alert('Participant points updated!');
  }
}
