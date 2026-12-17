import { Component, OnDestroy, OnInit } from '@angular/core';

interface Slide {
  src: string;
  texto: string;
}
@Component({
  selector: 'app-nossa-historia',
  templateUrl: './nossa-historia.component.html',
  styleUrls: ['./nossa-historia.component.scss'],
})
export class NossaHistoriaComponent implements OnInit, OnDestroy {
  slides: Slide[] = [
        {
      src: 'assets/nossa-historia/foto-5.jpg',
      texto: 'Cada momento ao seu lado se torna especial, mais uma festa juntos.',
    },
        {
      src: 'assets/nossa-historia/foto-72.jpg',
      texto: 'Cada momento ao seu lado se torna especial, mais uma festa juntos.',
    },
        {
      src: 'assets/nossa-historia/foto-119.jpg',
      texto: 'Cada momento ao seu lado se torna especial, mais uma festa juntos.',
    },
        {
      src: 'assets/nossa-historia/foto-176.jpg',
      texto: 'Cada momento ao seu lado se torna especial, mais uma festa juntos.',
    },
        {
      src: 'assets/nossa-historia/foto-237.jpg',
      texto: 'Cada momento ao seu lado se torna especial, mais uma festa juntos.',
    },
    {
      src: 'assets/nossa-historia/niver-prima.jpg',
      texto: 'Cada momento ao seu lado se torna especial, mais uma festa juntos.',
    },
    {
      src: 'assets/nossa-historia/casal.jpg',
      texto: 'Casamento do primo e marcamos presença',
    },
    {
      src: 'assets/nossa-historia/ensaio.jpg',
      texto: 'Fizemos nossa seção de fotos para o notal.',
    },
    {
      src: 'assets/nossa-historia/niver-amanda.jpeg',
      texto: 'Que noite divertida nossa em família. Entre risadas e conversas animadas, atacamos o rodízio de massas como verdadeiros campeões (mais uma das muitas vezes que não resitimos a um farto prato de pizza, talharim e ravióli). Momentos assim. ao lado de quem amamos tornam qualquer celebração mais especial.',
    },
    {
      src: 'assets/nossa-historia/concerto.jpg',
      texto: 'Nosso primeiro concerto romântico juntos, ao som de Coldplay e Imagem Dragons.',
    },
    {
      src: 'assets/nossa-historia/pedido-casamento.jpg',
      texto: 'Dia do sim S2.',
    },
  ];

  slideAtual = 0;
  private slideInterval!: ReturnType<typeof setInterval>;

  ngOnInit() {
    this.slideInterval = setInterval(() => this.nextSlide(), 5000);
  }

  ngOnDestroy() {
    clearInterval(this.slideInterval);
  }

  startAutoSlide() {
    this.slideInterval = setInterval(() => this.nextSlide(), 5000);
  }

  pauseAutoSlide() {
    clearInterval(this.slideInterval);
  }

  resumeAutoSlide() {
    this.startAutoSlide();
  }

  nextSlide() {
    this.slideAtual = (this.slideAtual + 1) % this.slides.length;
  }

  previousSlide() {
    this.slideAtual =
      (this.slideAtual - 1 + this.slides.length) % this.slides.length;
  }
}
