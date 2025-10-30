import { Component, OnInit } from '@angular/core';
import { LugarService } from '../../lugares/lugar.service';
import { Categoria } from '../../categorias/categoria';
import { Lugar } from '../../lugares/lugar';
import { CategoriaService } from '../../categorias/categoria.service';

@Component({
  selector: 'app-galeria',
  standalone: false,
  templateUrl: './galeria.component.html',
  styleUrl: './galeria.component.scss'
})
export class GaleriaComponent implements OnInit {

  lugares: Lugar[] = [];
  categoriasFiltro: Categoria[] = [];
  nomeFiltro: string ='';
  categoriaFiltro: string ='';

  constructor(
    private lugarservice: LugarService,
    private categoriaService: CategoriaService
  ){}


  ngOnInit(): void {
      this.categoriaService.obterTodas()
      .subscribe(categorias => this.categoriasFiltro = categorias )

      this.lugarservice.obterTodos()
      .subscribe(lugaresResposta => this.lugares = lugaresResposta);

    }

    getTotalEstrelas(lugar: Lugar) : string{
      return '&#9733;'.repeat(lugar.avaliacao || 0) + '&#9734'.repeat(5 - (lugar.avaliacao || 0));
        //logica pra renderiza as estrelas da avaliação

    }


    filtrar(){

      this.lugarservice.filtrar(this.nomeFiltro, this.categoriaFiltro)
      .subscribe(resultado => this.lugares = resultado);


    }

}

//esse '&#9733;' e o'&#9734' são dois codigos pra renderiza duas estrela uma cheia e outra vazia
