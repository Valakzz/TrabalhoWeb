


async function getAlunos() {
  let url = "http://localhost:8080/alunos";

  const response = await fetch(url);
  const data = await response.json()
  

  console.log(data);

  const Aluno = document.querySelector('.alunos')
  
  for( let aluno of data){

    
    let li = document.createElement('li')
   li.innerHTML += `Id: ${aluno.id}  Nome: ${aluno.nome}<br>`
   Aluno.appendChild(li)

   

  }
   
};

// fiz uma função que cadastrar um aluno
async function cadastrarAluno(){
    // peguei os elementos deles no html com seus valores
   let id = document.getElementById('idAluno').value
    let nome = document.getElementById('nomeAluno').value
    // fiz um objeto para guardar os valores
    let dados ={
      id,
      nome
      
    }
      // fiz uma url com o cadastro
      let url = "http://localhost:8080/cadastro";
      // fiz uma variavel response que espera e recebe a fetch passando a ulr e um objeto com method, headers e body que tem json com os dados
      const response = await fetch(url, {
        method: 'POST',
        headers: { "Content-type": "application/json" },
        body: JSON.stringify(dados),
        
      })
      const data   = await response.json()

      
      // fazemos que o site atualize automaticamente
      console.log(data)
      window.location.reload()
        
     
     
       


};

//document.getElementById('cadastro');


   iniciar  = () => {
  document.addEventListener('click', e =>{
    const el = e.target

   if(el.classList.contains('cadastro')){
     cadastrarAluno()
   }
    if(el.classList.contains('atualizar')) AtualizarAluno()
   
    
    

   
  })
};






async function AtualizarAluno() {

 

  let id = document.getElementById('idAluno').value
  let nome = document.getElementById('nomeAluno').value

  

 if( id == '' && nome === ''){
    alert('Não tem nenhum nome ou id para atualizar')
    return
   }
   

   
  
  let dados ={
    id,
    nome
  }
  let url = "http://localhost:8080/atualizar";
  const response = await fetch(url,{
    method: 'PUT',
    headers: {"Content-type": "application/json"},
    body: JSON.stringify(dados)
  })
  
     const data = await response.json()
   if (data === "Aluno não encontrado") {
    alert("Id não encontrado")
    return
  }

  
  

  window.location.reload()
  
 


  
};
 
iniciar()

getAlunos();
