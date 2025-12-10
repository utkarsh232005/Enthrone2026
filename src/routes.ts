import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LeaderboardComponent } from './components/leaderboard/leaderboard.component';
import { VotingComponent } from './components/voting/voting.component';
import { AdminComponent } from './components/admin/admin.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent, title: 'Enthrone - Home' },
  { path: 'leaderboard', component: LeaderboardComponent, title: 'Enthrone - Leaderboard' },
  { path: 'voting', component: VotingComponent, title: 'Enthrone - Live Voting' },
  { 
    path: 'admin', 
    component: AdminComponent, 
    title: 'Enthrone - Admin Panel',
    canActivate: [authGuard] 
  },
  { path: '**', redirectTo: '', pathMatch: 'full' } // Redirect unknown paths to home
];
