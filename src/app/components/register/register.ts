import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators, AbstractControl } from '@angular/forms';

// Validación personalizada La fecha no puede ser anterior a la actual
function validarFechaFutura(control: AbstractControl) {
  const fechaElegida = new Date(control.value);
  const hoy = new Date();
  // Reseteamos las horas para comparar solo los días
  hoy.setHours(0, 0, 0, 0);
  return fechaElegida < hoy ? { fechaPasada: true } : null;
}








@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  registroForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(8)]),
    fecha: new FormControl('', [Validators.required, validarFechaFutura])
  });

  guardar() {
    if (this.registroForm.valid) {
      alert('¡Registro exitoso para el evento!');
    }
  }
}
