import { Injectable, signal } from '@angular/core';

export interface Section {
  name: string;
  points: number;
}

export interface Participant {
  id: number;
  name: string;
  section: string;
  points: number;
}

@Injectable({
  providedIn: 'root'
})
export class EventStateService {
  // --- STATE SIGNALS ---
  liveVoting = signal(false);
  activeTab = signal<'section' | 'participant'>('section');
  isAuthenticated = signal(false);

  sections = signal<Section[]>([
    { name: 'Section A - Titans', points: 250 },
    { name: 'Section B - Warriors', points: 220 },
    { name: 'Section C - Phoenix', points: 180 },
    { name: 'Section D - Mavericks', points: 150 },
  ]);

  participants = signal<Participant[]>([
    { id: 1, name: 'Rohan Sharma', section: 'Section A', points: 120 },
    { id: 2, name: 'Priya Patel', section: 'Section C', points: 115 },
    { id: 3, name: 'Amit Singh', section: 'Section B', points: 95 },
    { id: 4, name: 'Sneha Verma', section: 'Section D', points: 80 },
    { id: 5, name: 'Vikram Rao', section: 'Section A', points: 75 },
    { id: 6, name: 'Anjali Mehta', section: 'Section C', points: 70 },
    { id: 7, name: 'Karan Gupta', section: 'Section B', points: 65 },
    { id: 8, name: 'Divya Reddy', section: 'Section D', points: 60 },
  ]);

  // --- AUTHENTICATION ---
  login(secretKey: string): boolean {
    if (secretKey === 'ENTHRONE2024') {
      this.isAuthenticated.set(true);
      return true;
    }
    return false;
  }

  // --- ACTIONS ---
  toggleLiveVoting(): void {
    this.liveVoting.update(status => !status);
  }

  updateSectionPoints(sectionName: string, points: number): void {
    this.sections.update(sections => 
      sections.map(s => s.name === sectionName ? { ...s, points } : s)
    );
  }

  addParticipant(name: string, section: string): void {
    this.participants.update(participants => {
      const newId = participants.length > 0 ? Math.max(...participants.map(p => p.id)) + 1 : 1;
      const newParticipant: Participant = { id: newId, name, section, points: 0 };
      return [...participants, newParticipant];
    });
  }

  removeParticipant(participantId: number): void {
    this.participants.update(participants => 
      participants.filter(p => p.id !== participantId)
    );
  }

  updateParticipantPoints(participantId: number, points: number): void {
    this.participants.update(participants =>
      participants.map(p => p.id === participantId ? { ...p, points } : p)
    );
  }
  
  addVoteToParticipant(participantId: number): void {
    this.participants.update(participants =>
      participants.map(p => p.id === participantId ? { ...p, points: p.points + 1 } : p)
    );
  }
}
