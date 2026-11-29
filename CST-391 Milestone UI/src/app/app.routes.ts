import { Routes } from '@angular/router';
import { GamesList } from './pages/games-list/games-list';
import { GameForm } from './pages/game-form/game-form';
import { GameDetails } from './pages/game-details/game-details';

export const routes: Routes = [
  { path: '', redirectTo: 'games', pathMatch: 'full' },
  { path: 'games', component: GamesList },
  { path: 'games/new', component: GameForm },
  { path: 'games/:gameId', component: GameDetails },
  { path: 'games/:gameId/edit', component: GameForm }
];
