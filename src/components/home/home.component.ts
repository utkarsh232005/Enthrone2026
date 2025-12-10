import { Component, ChangeDetectionStrategy } from '@angular/core';
import { HeroComponent } from '../hero/hero.component';
import { ScheduleComponent } from '../schedule/schedule.component';
import { SpeakersComponent } from '../speakers/speakers.component';
import { RegistrationComponent } from '../registration/registration.component';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    HeroComponent,
    ScheduleComponent,
    SpeakersComponent,
    RegistrationComponent,
  ],
  template: `
    <app-hero />
    <app-schedule />
    <app-speakers />
    <app-registration />
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent {}
