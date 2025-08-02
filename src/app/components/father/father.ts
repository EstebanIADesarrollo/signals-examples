import { Component, signal, Signal } from '@angular/core';
import { Child } from '../child/child';

@Component({
  selector: 'app-father',
  imports: [Child],
  templateUrl: './father.html',
  styleUrl: './father.css'
})

export class Father {

  message: Signal<string> = signal('Hello from Father');

}
