import { Component } from '@angular/core';
import { PixDialogComponent } from '../pix-dialog/pix-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { MercadoPagoService } from 'src/app/pixpayment/mercado-pago.service';
import { PRESENTES } from 'src/app/shared/constants';

@Component({
  selector: 'app-lista-presentes',
  templateUrl: './lista-presentes.component.html',
  styleUrls: ['./lista-presentes.component.scss'],
})
export class ListaPresentesComponent {
  readonly presentes = PRESENTES;

  constructor(
    private dialog: MatDialog,
    private pixService: MercadoPagoService
  ) {}

  openPixDialogFromAPI(presente: any) {
    const emailCliente = 'cliente@example.com'; // Opcional: capture o email real do usuário.

    this.pixService
      .gerarPixMercadoPago(
        presente.titulo, // Pode usar presente.id se existir um ID único
        presente.descricao,
        presente.valor,
        emailCliente
      )
      .subscribe({
        next: (resposta) => {
          const pixQrCodeBase64 =
            resposta.point_of_interaction.transaction_data.qr_code_base64;
          const pixQrCodeText =
            resposta.point_of_interaction.transaction_data.qr_code;

          this.dialog.open(PixDialogComponent, {
            data: {
              ...presente,
              pixQrCodeBase64,
              pixQrCodeText,
            },
            width: '100%',
            maxWidth: '400px',
          });
        },
        error: (erro) => {
          console.error('Erro ao gerar Pix:', erro);
          alert('Erro ao gerar Pix. Tente novamente mais tarde.');
        },
      });
  }

  openPixDialog(presente: any) {
    const valor = presente.valor;
    const chavePix = '6d9ee5b4-4c4e-4744-ad8d-7197aec8004e'; // Sua chave PIX aleatória
    const nomeBeneficiario = 'Eduardo & Evila';
    const cidadeBeneficiario = 'Manaus';

    const txid = `TX${presente.id || ''}${Date.now()}`.substring(0, 25);

    const pixCode = this.gerarPixCode(
      chavePix,
      nomeBeneficiario,
      cidadeBeneficiario,
      valor,
      txid
    );

    this.dialog.open(PixDialogComponent, {
      data: {
        ...presente,
        pixCode,
      },
      width: '100%',
      maxWidth: '400px',
    });
  }

  gerarPixCode(
    chavePix: string,
    nome: string,
    cidade: string,
    valor?: number,
    txid: string = '***'
  ): string {
    const formatarCampo = (id: string, valorCampo: string): string => {
      const tamanho = valorCampo.length.toString().padStart(2, '0');
      return `${id}${tamanho}${valorCampo}`;
    };

    const payloadFormatIndicator = formatarCampo('00', '01');
    const merchantAccountInformation = formatarCampo(
      '26',
      formatarCampo('00', 'br.gov.bcb.pix') + formatarCampo('01', chavePix)
    );
    const merchantCategoryCode = formatarCampo('52', '0000'); // Categoria do comerciante (0000 para não especificado)
    const transactionCurrency = formatarCampo('53', '986'); // Moeda: Real Brasileiro

    // Campo do Valor (ID 54)
    let campoValor = '';
    if (valor) {
      // Formata o valor com 2 casas decimais, sem R$
      const valorFormatado = valor.toFixed(2);
      campoValor = formatarCampo('54', valorFormatado);
    }

    const countryCode = formatarCampo('58', 'BR');
    const merchantName = formatarCampo('59', nome.substring(0, 25)); // Limita o nome a 25 caracteres
    const merchantCity = formatarCampo('60', cidade.substring(0, 15)); // Limita a cidade a 15 caracteres

    // Campo Adicional com o TXID (ID 62)
    const additionalDataFieldTemplate = formatarCampo(
      '62',
      formatarCampo('05', txid)
    );

    // Concatena todos os campos para calcular o CRC16
    const payload = `${payloadFormatIndicator}${merchantAccountInformation}${merchantCategoryCode}${transactionCurrency}${campoValor}${countryCode}${merchantName}${merchantCity}${additionalDataFieldTemplate}`;

    // Calcula e adiciona o CRC16
    const crc16 = this.calcularCRC16(payload + '6304');
    return `${payload}6304${crc16}`;
  }

  calcularCRC16(payload: string): string {
    let crc = 0xffff;
    const polinomio = 0x1021;

    for (let i = 0; i < payload.length; i++) {
      crc ^= payload.charCodeAt(i) << 8;
      for (let j = 0; j < 8; j++) {
        if ((crc & 0x8000) !== 0) {
          crc = (crc << 1) ^ polinomio;
        } else {
          crc <<= 1;
        }
      }
    }

    return ('0000' + (crc & 0xffff).toString(16).toUpperCase()).slice(-4);
  }
}
