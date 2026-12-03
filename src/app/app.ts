import { Component, signal, ChangeDetectionStrategy, Inject, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Hero } from './components/hero/hero';
import { Registration } from './components/registration/registration';
import { Queue } from './components/queue/queue';
import { Coupon } from './components/coupon/coupon';
import { JourneyService } from './core/services/journey.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    Hero,
    Registration,
    Queue,
    Coupon,
  ],
  templateUrl: './app.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class App implements OnInit {
  readonly journey = inject(JourneyService);

  ngOnInit(): void {
    void this.journey.initialize();
  }
}
