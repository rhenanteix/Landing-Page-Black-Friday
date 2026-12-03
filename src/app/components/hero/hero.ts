import { Component, ChangeDetectionStrategy, output } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  templateUrl: 'hero.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class Hero {

  readonly redeem = output<void>();
}
