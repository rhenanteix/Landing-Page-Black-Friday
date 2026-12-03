import { Component, ChangeDetectionStrategy, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-coupon',
  standalone: true,
  templateUrl: './coupon.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})

export class Coupon {
  readonly code = input.required<string>();
  readonly busy = input(false);
  readonly online = input(true);
  readonly success = input(false);
  readonly restaurantClick = output<void>();

  readonly copied = signal(false);
  readonly copyError = signal(false);

  async copyCoupon(): Promise<void> {
    this.copyError.set(false);

    try {
      await navigator.clipboard.writeText(this.code());

      this.copied.set(true)
    } catch {
      this.copyError.set(true)
    }
  }

}
