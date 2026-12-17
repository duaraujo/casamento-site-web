import { Component } from '@angular/core';
import { Message, MessageService } from './service/message.service';

@Component({
  selector: 'app-mensagens',
  templateUrl: './mensagens.component.html',
  styleUrls: ['./mensagens.component.scss'],
})
export class MensagensComponent {
  mensagens: Message[] = [];

  novaMensagem: Message = {
    nome: '',
    texto: '',
  };

  sucesso = false;
  erro = false;

  constructor(private messageService: MessageService) {}

  ngOnInit() {
    this.carregarMensagens();
  }

  carregarMensagens() {
    this.messageService.getAll().subscribe({
      next: (mensagens) => (this.mensagens = mensagens),
      error: () => (this.erro = true),
    });
  }

  enviarMensagem() {
    if (!this.novaMensagem.nome || !this.novaMensagem.texto) return;

    this.messageService.create(this.novaMensagem).subscribe({
      next: (msg) => {
        this.mensagens.unshift(msg);
        this.novaMensagem = { nome: '', texto: '' };
        this.sucesso = true;
        setTimeout(() => (this.sucesso = false), 3000);
      },
      error: () => {
        this.erro = true;
        setTimeout(() => (this.erro = false), 3000);
      },
    });
  }
}
