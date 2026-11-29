
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Games } from '../../services/games';
import { Game } from '../../models/game';

@Component({
    selector: 'app-game-details',
    standalone: true,
    imports: [CommonModule, RouterLink],
    templateUrl: './game-details.html',
    styleUrl: './game-details.css'
})
export class GameDetails implements OnInit {

    game: Game | null = null;
    errorMessage = '';
    loading = true;

    constructor(
        private route: ActivatedRoute,
        private router: Router,
        private gamesService: Games,
        private cdr: ChangeDetectorRef
    ) {}

    ngOnInit(): void {
        const gameId = Number(this.route.snapshot.paramMap.get('gameId'));

        if (!gameId || isNaN(gameId)) {
            this.errorMessage = 'Invalid game ID.';
            this.loading = false;
            return;
        }

        this.gamesService.getGameById(gameId).subscribe({
            next: (game) => {
                this.game = game;
                this.loading = false;
                this.cdr.markForCheck();
            },
            error: (error) => {
                console.error('Error loading game:', error);
                this.errorMessage = 'Unable to load this game.';
                this.loading = false;
                this.cdr.markForCheck();
            }
        });
    }

    onDelete(): void {
        if (!this.game) {
            return;
        }

        const confirmed = confirm(
            `Are you sure you want to delete "${this.game.title}"?`
        );

        if (!confirmed) {
            return;
        }

        this.gamesService.deleteGame(this.game.game_id).subscribe({
            next: () => {
                this.router.navigate(['/games']);
            },
            error: (error) => {
                console.error('Error deleting game:', error);
                this.errorMessage = 'Unable to delete this game.';
                this.cdr.markForCheck();
            }
        });
    }
}
