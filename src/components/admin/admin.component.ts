import { Component, ChangeDetectionStrategy, inject, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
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
              <button (click)="toggleVoting()" class="px-6 py-2 font-bold text-sm tracking-widest uppercase transition-colors duration-300 rounded-sm text-white"
                [class.bg-red-600]="eventStateService.liveVoting()"
                [class.hover:bg-red-700]="eventStateService.liveVoting()"
                [class.bg-green-600]="!eventStateService.liveVoting()"
                [class.hover:bg-green-700]="!eventStateService.liveVoting()">
                {{ eventStateService.liveVoting() ? 'STOP VOTING' : 'START VOTING' }}
              </button>
              <span class="font-semibold"
                [class.text-green-400]="eventStateService.liveVoting()"
                [class.text-red-400]="!eventStateService.liveVoting()">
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
                <button type="submit" [disabled]="sectionsForm.invalid" class="px-6 py-2 font-bold text-sm tracking-widest uppercase bg-[var(--accent-teal)] hover:bg-teal-700 text-white rounded-sm disabled:opacity-50 disabled:cursor-not-allowed">Update Section Points</button>
              </div>
            </form>
          </section>

          <!-- Manage Mr. & Ms. Enthrone Participants -->
          <section class="bg-[var(--bg-card)] p-6 rounded-lg border border-white/10">
            <h2 class="text-2xl font-bold font-['Teko',_sans_serif] tracking-wider text-[var(--accent-saffron)] mb-4">Manage Participants</h2>
            
            <!-- Add Participant Form -->
            <form [formGroup]="addParticipantForm" (ngSubmit)="addParticipant()" class="flex flex-col md:flex-row items-end gap-4 mb-6 p-4 border border-white/10 rounded-lg">
              <div class="flex-grow w-full">
                <label for="new-participant-name" class="text-gray-300 font-semibold text-sm mb-1 block">Name</label>
                <input id="new-participant-name" type="text" formControlName="name" placeholder="Participant Name" class="w-full bg-black/20 rounded-md border border-gray-700 p-2 text-gray-200 focus:outline-none focus:border-[var(--accent-saffron)] focus:ring-1 focus:ring-[var(--accent-saffron)]">
              </div>
              <div class="flex-grow w-full">
                <label for="new-participant-section" class="text-gray-300 font-semibold text-sm mb-1 block">Section</label>
                <input id="new-participant-section" type="text" formControlName="section" placeholder="e.g. Section A" class="w-full bg-black/20 rounded-md border border-gray-700 p-2 text-gray-200 focus:outline-none focus:border-[var(--accent-saffron)] focus:ring-1 focus:ring-[var(--accent-saffron)]">
              </div>
              <button type="submit" [disabled]="addParticipantForm.invalid" class="w-full md:w-auto px-6 py-2 font-bold text-sm tracking-widest uppercase bg-[var(--accent-saffron)] hover:bg-yellow-500 text-black rounded-sm disabled:opacity-50 disabled:cursor-not-allowed">Add Participant</button>
            </form>

            <!-- Existing Participants List -->
            <div class="space-y-2">
              @for(participant of eventStateService.participants(); track participant.id) {
                <div class="flex items-center justify-between bg-black/20 p-3 rounded-md">
                  <div>
                    <p class="font-bold text-white">{{ participant.name }}</p>
                    <p class="text-sm text-gray-400">{{ participant.section }}</p>
                  </div>
                  <button (click)="removeParticipant(participant.id)" class="px-3 py-1 text-xs font-bold tracking-widest uppercase bg-red-600 hover:bg-red-700 text-white rounded-sm">Remove</button>
                </div>
              } @empty {
                <p class="text-center text-gray-400 py-4">No participants added yet.</p>
              }
            </div>
          </section>

          <!-- Mr. & Ms. Enthrone Points -->
          <section class="bg-[var(--bg-card)] p-6 rounded-lg border border-white/10">
            <h2 class="text-2xl font-bold font-['Teko',_sans_serif] tracking-wider text-[var(--accent-saffron)] mb-4">Mr. & Ms. Enthrone Points</h2>
            @if (participantsForm) {
                <form [formGroup]="participantsForm" (ngSubmit)="updateAllParticipants()" class="space-y-4">
                  @for(participant of eventStateService.participants(); track participant.id) {
                    <div class="grid grid-cols-3 items-center gap-4">
                      <label [for]="'participant-' + participant.id" class="col-span-1 text-gray-300 font-semibold">{{ participant.name }}</label>
                      <input [id]="'participant-' + participant.id" type="number" [formControlName]="participant.id" class="col-span-2 bg-black/20 rounded-md border border-gray-700 p-2 text-gray-200 focus:outline-none focus:border-[var(--accent-saffron)] focus:ring-1 focus:ring-[var(--accent-saffron)]">
                    </div>
                  } @empty {
                    <p class="text-center text-gray-400 py-4">Add participants to manage their points.</p>
                  }

                  @if (eventStateService.participants().length > 0) {
                    <div class="text-right">
                      <button type="submit" [disabled]="participantsForm.invalid" class="px-6 py-2 font-bold text-sm tracking-widest uppercase bg-[var(--accent-teal)] hover:bg-teal-700 text-white rounded-sm disabled:opacity-50 disabled:cursor-not-allowed">Update Participant Points</button>
                    </div>
                  }
                </form>
            }
          </section>

        </main>
      </div>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AdminComponent {
  eventStateService = inject(EventStateService);
  private fb = inject(FormBuilder);

  sectionsForm: FormGroup;
  participantsForm!: FormGroup;
  addParticipantForm: FormGroup;

  constructor() {
    // Form for sections (static)
    const sectionControls = this.eventStateService.sections().reduce((acc, section) => {
      acc[section.name] = [section.points, Validators.required];
      return acc;
    }, {} as {[key: string]: any});
    this.sectionsForm = this.fb.group(sectionControls);

    // Form for adding a new participant
    this.addParticipantForm = this.fb.group({
      name: ['', Validators.required],
      section: ['', Validators.required]
    });

    // Effect to rebuild the participants point-update form whenever the participant list changes.
    effect(() => {
      const participants = this.eventStateService.participants();
      const participantControls = participants.reduce((acc, p) => {
        const existingValue = this.participantsForm?.get(String(p.id))?.value;
        acc[p.id] = [existingValue ?? p.points, Validators.required];
        return acc;
      }, {} as {[key: string]: any});
      this.participantsForm = this.fb.group(participantControls);
    });
  }

  toggleVoting(): void {
    this.eventStateService.toggleLiveVoting();
  }

  updateAllSections(): void {
    if (this.sectionsForm.invalid) return;
    const formValues = this.sectionsForm.value;
    for (const sectionName in formValues) {
      const points = Number(formValues[sectionName]);
      this.eventStateService.updateSectionPoints(sectionName, points);
    }
    alert('Section points updated!');
  }

  updateAllParticipants(): void {
    if (this.participantsForm.invalid) return;
    const formValues = this.participantsForm.value;
    for (const participantId in formValues) {
       const points = Number(formValues[participantId]);
      this.eventStateService.updateParticipantPoints(Number(participantId), points);
    }
    alert('Participant points updated!');
  }

  addParticipant(): void {
    if (this.addParticipantForm.valid) {
      const { name, section } = this.addParticipantForm.value;
      this.eventStateService.addParticipant(name, section);
      this.addParticipantForm.reset();
    }
  }

  removeParticipant(participantId: number): void {
    if (confirm('Are you sure you want to remove this participant?')) {
      this.eventStateService.removeParticipant(participantId);
    }
  }
}
