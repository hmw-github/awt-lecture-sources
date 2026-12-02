import { Component, effect, Input, WritableSignal, ChangeDetectionStrategy } from '@angular/core';

@Component({
  selector: 'app-counter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.Eager,
  template: `
    <div>
      <h2>Count: {{ count() }}</h2>
      <button (click)="increment()">+</button>
    </div>
  `
})
export class CounterComponent {
  @Input() count!: WritableSignal<number>;
  
  constructor() {
    effect(() => {
      console.log('Count changed:', this.count());
    });
  }
  
  increment() {
    //this.count.set(this.count() + 1);
    // or update:
    this.count.update(() => this.count() + 1);
  }
}