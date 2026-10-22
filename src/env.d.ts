declare namespace App {
  interface Locals {
    member: import('./lib/auth').Member | null;
  }
}
