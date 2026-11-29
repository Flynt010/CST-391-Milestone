
import { Component, inject, OnInit, ChangeDetectorRef } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Games } from '../../services/games';
import { Game } from '../../models/game';

@Component({
  selector: 'app-game-form',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './game-form.html',
  styleUrl: './game-form.css'
})
export class GameForm implements OnInit {
  errorMessage = '';
  isEditMode = false;
  gameId: number | null = null;

  private fb = inject(FormBuilder);

  gameForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.maxLength(150)]],
    platform: ['', [Validators.required, Validators.maxLength(100)]],
    genre: ['', [Validators.required, Validators.maxLength(50)]],
    release_year: [new Date().getFullYear(), Validators.required],
    purchase_price: [0, [Validators.required, Validators.min(0)]],
    completed: [false],
    date_added: [new Date().toISOString().slice(0, 10), Validators.required]
  });

  constructor(
    private gamesService: Games,
    private router: Router,
    private route: ActivatedRoute,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('gameId');

    if (!id) {
      return;
    }

    this.gameId = Number(id);
    this.isEditMode = true;

    if (!this.gameId || isNaN(this.gameId)) {
      this.errorMessage = 'Invalid game ID.';
      return;
    }

    this.gamesService.getGameById(this.gameId).subscribe({
      next: (game: Game) => {
        this.gameForm.patchValue({
          title: game.title,
          platform: game.platform,
          genre: game.genre,
          release_year: game.release_year,
          purchase_price: game.purchase_price,
          completed: game.completed,
          date_added: game.date_added.slice(0, 10)
        });

        this.cdr.markForCheck();
      },
      error: (error) => {
        console.error('Error loading game for editing:', error);
        this.errorMessage = 'Unable to load this game.';
        this.cdr.markForCheck();
      }
    });
  }

  onSubmit(): void {
    if (this.gameForm.invalid) {
      this.gameForm.markAllAsTouched();
      return;
    }

    const gameData = this.gameForm.getRawValue();

    if (this.isEditMode && this.gameId !== null) {
      this.gamesService.updateGame(this.gameId, gameData).subscribe({
        next: () => {
          this.router.navigate(['/games', this.gameId]);
        },
        error: (error) => {
          console.error('Error updating game:', error);
          this.errorMessage = 'Unable to update the game. Please try again.';
        }
      });

      return;
    }

    this.gamesService.createGame(gameData).subscribe({
      next: () => {
        this.router.navigate(['/games']);
      },
      error: (error) => {
        console.error('Error creating game:', error);
        this.errorMessage = 'Unable to add the game. Please try again.';
      }
    });
  }
}
