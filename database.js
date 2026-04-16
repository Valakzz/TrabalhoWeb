export class Database {
  constructor() {
    this.alunos = [
      { id: 1, nome: "Marcos" },
      { id: 2, nome: "Jinx" },
      { id: 3, nome: "Neto" },
    ];

    this.profs = [
      { id: 11, nome: "Marlos" },
      { id: 22, nome: "Joari" },
      { id: 33, nome: "Daniel" },
    ];

    this.tecnicos = [
      { id: 44, nome: "Mara" },
      { id: 55, nome: "Vander" },
      { id: 66, nome: "Fagnar" },
    ];
  }

  getAlunoById(id) {
    for (let aluno of this.alunos) {
      if (aluno.id == id) {
        return aluno;
      }
    }

    return "Aluno not found 404!";
  }

  getProfById(id) {

    for(let prof of this.profs){
      if(prof.id == id)
        return prof;
    }

    return "Prof not found 404!";
  }


  cadastrarAluno(data){
    this.alunos.push(data);
    
  }

  // fizemos uma função que recebe data
  atualizarAluno(data){
   // fizemos um laço de repetição que pecorrer o bojeto alunos
    for(let idalunos  of this.alunos){


      
      // fizemos um if se o idaalunos.id for igual data.id
      if(idalunos.id == data.id){
        // idaalunos.nome = o nome do data.nome
        idalunos.nome = data.nome
        return  1 
      }

    
     
    
    }
      return 0
    /* Verificar se existe o ID no vetor this.alunos */
      //Achou: Atualiza e retorna 1
      //Nao achou: retorna 0
  }

  
}
