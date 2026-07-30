import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
  standalone: false
})
export class AppComponent implements OnInit {
  menuAbierto = false;
  cargando = true;

  ngOnInit() {
    setTimeout(() => {
      this.cargando = false;
    }, 3500); 
  }

  irASeccion(id: string): void {
    this.menuAbierto = false;
    const elemento = document.getElementById(id);
    if (elemento) {
      elemento.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
}