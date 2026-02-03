import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-game',
  imports: [CommonModule, FormsModule],
  templateUrl: './game.html',
  styleUrl: './game.scss',
})
export class Game {
  choice = ['rock', 'paper', 'scissors'];
  playerChoice: string | null = null;
  computerChoice: string | null = null;
  result: string | null = null;

  /**
   * Returns a random number between 0 and the given maximum.
   * @param max The maximum number to generate.
   * @returns A random number between 0 and the given maximum.
   */
  getRandomNumber(max: number): number {
    return Math.floor(Math.random() * max);
  }

  determineWinner(player: string, computer: string): string {
    if (player === computer) {
      this.result = 'It\'s a tie!';
      if (player === 'rock') {
        this.result += ' Both chose rock.';
      } else if (player === 'paper') {
        this.result += ' Both chose paper.';
      } else {
        this.result += ' Both chose scissors.';
      }
    } else if (
      (player === 'rock' && computer === 'scissors') ||
      (player === 'paper' && computer === 'rock') ||
      (player === 'scissors' && computer === 'paper')
    ) {
      this.result = 'You win!';
    } else {
      this.result = 'Computer wins!';
    }
    return this.result;
  }

  play(choice: string): void {
    this.playerChoice = choice;
    this.computerChoice = this.choice[this.getRandomNumber(3)];
    this.result = this.determineWinner(this.playerChoice, this.computerChoice);

  }

  getImage(choice: string | null): string {
    if (!choice) {
      return '';
    }
    return `public/${choice}.jpeg`;
  }
}
