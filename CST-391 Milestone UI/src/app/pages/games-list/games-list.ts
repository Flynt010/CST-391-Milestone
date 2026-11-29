import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { Games } from '../../services/games';
import { Game } from '../../models/game';
import { CommonModule } from '@angular/common';

import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-games-list',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './games-list.html',
    styleUrl: './games-list.css'
})
export class GamesList implements OnInit {

    games: Game[] = [];
    errorMessage = '';

    constructor(
        private gamesService: Games,
        private cdr: ChangeDetectorRef
    ) {}

    ngOnInit(): void {
        this.gamesService.getGames().subscribe({
            next: (games) => {
                console.log('Games received from API:', games);
                console.log('Number of games:', games.length);

                this.games = games;

                this.cdr.markForCheck();
            },
            error: (error) => {
                console.error('Error loading games:', error);
                this.errorMessage = 'Unable to load games.';
            }
        });
    }
}
