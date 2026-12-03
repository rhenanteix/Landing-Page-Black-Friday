import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';

@Component({
  selector: 'app-queue',
  standalone: true,
  templateUrl: './queue.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class Queue {
  readonly time = input.required<string>();
  readonly progress = input.required<number>();
  readonly busy = input(false);
  readonly canRetry = input(false);
  readonly retry = output<void>();
}
