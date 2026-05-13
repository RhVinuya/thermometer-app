import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {

  celsius: number = 0;
  fahrenheit: number = 32;
  percent = 20;
  dragging = false;
  updatingFromCelsius = false;
  updatingFromFahrenheit = false;
  min = -30;
  max = 200;

  ngOnInit(): void {
    this.onCelsiusChange('0');
  }

  get color() {
    if (this.celsius <= 0) return 'freezing'
    if (1 <= this.celsius && this.celsius <= 10) return 'cold'
    if (11 <= this.celsius && this.celsius <= 21) return 'mild'
    if (22 <= this.celsius && this.celsius <= 29) return 'warm'
    return 'hot'
  }

  get isOutOfRange(): boolean {
    return (
      this.celsius !== null &&
      (this.celsius < this.min || this.celsius > this.max)
    );
  }

  startDrag(event: PointerEvent) {
    this.dragging = true;
    this.updateValue(event);

    window.addEventListener('pointermove', this.onMove);
    window.addEventListener('pointerup', this.stopDrag);
  }

  onMove = (event: PointerEvent) => {
    if (!this.dragging) return;
    this.updateValue(event);
  };

  stopDrag = () => {
    this.dragging = false;
    window.removeEventListener('pointermove', this.onMove);
    window.removeEventListener('pointerup', this.stopDrag);
  };

  updateValue(event: PointerEvent) {
    const el = document.querySelector('.progress.vertical') as HTMLElement;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    let y = rect.bottom - event.clientY;
    let percent = (y / rect.height) * 100;
    percent = Math.max(0, Math.min(100, percent));
    percent = Math.round(percent);
    this.percent = percent;
    const c = this.min + (percent / 100) * (this.max - this.min);
    this.calculate(c);
  }

  private calculate(c: number) {
    const cFixed = Number(c.toFixed(1));
    const fFixed = Number(((cFixed * 9) / 5 + 32).toFixed(1));

    this.celsius = cFixed;
    this.fahrenheit = fFixed;

    if (c <= this.min) {
      this.percent = 0;
    } 
    else if (c >= this.max) {
      this.percent = 100;
    } 
    else {
      this.percent = Math.round(
        ((c - this.min) / (this.max - this.min)) * 100
      );
    }
  }

  onCelsiusChange(value: string) {
    const c = parseFloat(value);
    if (isNaN(c)) return;
    this.calculate(c);
  }

  onFahrenheitChange(value: string) {
    const f = parseFloat(value);
    if (isNaN(f)) return;

    const c = (f - 32) * 5 / 9;
    this.calculate(c);
  }
}
