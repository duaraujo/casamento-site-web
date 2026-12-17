import { Component } from '@angular/core';

interface Padrinho {
  nome: string;
  img: string;
  descricao: string;
}
@Component({
  selector: 'app-padrinhos',
  templateUrl: './padrinhos.component.html',
  styleUrls: ['./padrinhos.component.scss'],
})
export class PadrinhosComponent {
  padrinhos = [
    {
      nome: 'Edgar & Amanda',
      img: 'assets/padrinhos/p111.png',
      descricao: `De um lado, o irmão que compartilhou a infância, os sonhos e os caminhos da vida.
Do outro, a amiga que virou confidente, irmã de alma e presença constante em cada passo. Ter vocês ao nosso lado nesse momento tão importante é motivo de orgulho, alegria e muito amor.`,
    },
    {
      nome: 'Marcos & Paola',
      img: 'assets/padrinhos/p-marcos-paola.jpeg',
      descricao:
        'Desde as risadas nas noites de jogos até as conversas profundas no tererê, vocês sempre estiveram por perto, dividindo com a gente muito mais do que momentos. Cada saída, cada nova experiência fez com que a amizade de vocês se tornasse ainda mais especial pra nós, como parte da nossa história.',
    },
    {
      nome: 'Juan & Camila',
      img: 'assets/padrinhos/camila-juan.jpeg',
      descricao: `Ter vocês como padrinhos nos inspira a acreditar, com ainda mais força, no valor do amor verdadeiro — aquele que é paciência, amizade, propósito.
Uma união abençoada por Deus, guiada pela fé e firmada na escolha diária de crescer juntos. Vocês nos mostram que família se constrói com afeto, com valores e com presença.`,
    },
    {
      nome: 'Barbara & Liana',
      img: 'assets/padrinhos/madrinhas.jpeg',
      descricao:
        `Pela noiva: Desde os tempos de infância, entre risadas, segredos e sonhos compartilhados, vocês estiveram ao meu lado. Vocês fazem parte da minha história de um jeito único, e a presença de cada uma aqui não é apenas especial — é essencial. Ter vocês ao meu lado nesse capítulo tão importante é como fechar um ciclo lindo e abrir um novo, com a certeza de que a amizade verdadeira permanece, cresce e floresce com o tempo.`,
    },
  ];
}
