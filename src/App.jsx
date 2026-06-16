//Exercício 1 - Exibindo um texto
function Titulo ({texto}){
  return (
    <h1>{texto}</h1>
  )
}

//Exercício 2 - Exibindo um conteúdo
function Paragrafo({conteudo}){
  return (
    <p>{conteudo}</p>
  )
}

//Exercício 3 - Exibindo uma imagem
function Imagem ({src,alt}){
  return (
    <img scr={scr} alt={alt}></img>
  )
}

//Exercício 4 - Criando um botão
function Botao ({label}){
  return(
    <button>{label}</button>
  )
}

//Exercício 5 - Criando um perfil
function Usuario ({nome, idade}){
  return (
    <div>
      <p>Nome: {nome}</p>
      <p>Idade: {idade}</p>
    </div>
  )
}

//Exercício 6 - Criando um produto
function Produto ({nome, preco}){
  return (
    <div>
      <p>Nome do produto é {nome}</p>
      <p>O preço é {preco}</p>
    </div>
  )
}

//Exercício 7 - Saudação 
function Saudacao ({nome}){
  return (
    <p>Saudações, {nome}</p>
  )
}

//Exercício 8 - Criando um card simples
function CardSimples ({titulo, descricao}){
  return( 
    <div>
      <p>O título é {titulo}</p>
      <p>E sua descrição é {descricao}</p>
    </div>
  )
}

//Exercício 9 - Rodapé
function Rodape ({ano}){
  return (
    <p>© {ano}</p>
  )
}

//Exercício 10 - Exibindo uma mensagem
function Messagem ({span}){
  return(
    <p>Esta é a mensagem: {span}</p>
  )
}