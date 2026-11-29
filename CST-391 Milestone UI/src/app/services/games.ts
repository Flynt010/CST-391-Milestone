import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Game } from '../models/game';

@Injectable({
    providedIn: 'root'
})
export class Games {

    private apiUrl = 'http://localhost:3000/gameshelf/games';

    constructor(private http: HttpClient) { }

    getGames(): Observable<Game[]> {
        return this.http.get<Game[]>(this.apiUrl);
    }

    getGameById(gameId: number): Observable<Game> {
        return this.http.get<Game>(`${this.apiUrl}/${gameId}`);
    }

    createGame(game: Omit<Game, 'game_id'>): Observable<any> {
        return this.http.post(this.apiUrl, game);
    }

    updateGame(gameId: number, game: Omit<Game, 'game_id'>): Observable<any> {
        return this.http.put(`${this.apiUrl}/${gameId}`, game);
    }

    deleteGame(gameId: number): Observable<any> {
        return this.http.delete(`${this.apiUrl}/${gameId}`);
    }
}
