class CuentaBancaria {
  #saldo; // propiedad privada

  constructor(titular, saldoInicial) {
    this.titular = titular;
    this.#saldo = saldoInicial >= 0 ? saldoInicial : 0;
  }

  depositar(monto) {
    this.#saldo += monto;
  }

  extraer(monto) {
    if (monto > this.#saldo) {
      console.log("Fondos insuficientes");
    } else {
      this.#saldo -= monto;
    }
  }

  get saldo() {
    return this.#saldo;
  }

  set saldo(nuevoSaldo) {
    if (nuevoSaldo >= 0) {
      this.#saldo = nuevoSaldo;
    } else {
      console.log("El saldo no puede ser negativo");
    }
  }

  consultarSaldo() {
    console.log(`Saldo actual: $${this.#saldo}`);
  }
}
