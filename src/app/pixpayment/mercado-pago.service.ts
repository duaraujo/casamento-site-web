import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class MercadoPagoService {
  private baseUrl = 'https://casamento-backend-dev-ph3jnucdda-rj.a.run.app';

  constructor(private http: HttpClient) {}

  gerarPixMercadoPago(
    itemId: string,
    descricao: string,
    valor: number,
    emailCliente: string
  ) {
    return this.http.post<any>(`${this.baseUrl}/mercadopago/pix`, {
      itemId,
      description: descricao,
      amount: valor,
      payerEmail: emailCliente,
    });
  }
}
