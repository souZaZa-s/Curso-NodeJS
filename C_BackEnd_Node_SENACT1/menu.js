//instalado a biblio que permite entrada de dados
import PromptSync from "prompt-sync";

//aciona a função da biblio
let prompt = PromptSync();


//class é um modelo de algo(objeto)
class Pessoa {

    //atributo privado
    #senha;

    //construtor constroi mais de um objeto
    //para por os valores de cada obj, colocamos via parametro
    constructor(nome, idade, dataNasc, senha, palavraChave) {
        this.nome = nome
        this.idade = idade
        this.dataNasc = new Date(dataNasc).toLocaleString("pt-BR")
        this.#senha = senha
        this.palavraChave = palavraChave
    }

    apresentar() {
        console.log(`Olá me chamo ${this.nome}, tenho ${this.idade} anos`);
    }

    //metodo especial que permite eu gerenciar a visualizacao da senha
    get senha() {
        const palavraChave = prompt("Para ve a sua senha, você precisa digitar a palavra chave: ");

        //condicional simples
        if (this.palavraChave == palavraChave) {
            return this.#senha;
        }
        else {
            return "Foi mal, tente novamente!";
        }
    }
}

class Aluno  extends Pessoa{
    constructor(nome, idade, dataNasc, ra){
        super(nome, idade, dataNasc);
        this.ra = ra
    }

    respondeChamada() {
        console.log(`Aluno ${this.ra} Presente!`)
    }

    //polimorfismo
    //sobreescrita - override
    apresentar(){
        // Interpolação
        console.log(`Ola Sou o aluno(a) ${this.nome}, meu RA é ${this.ra}`)
        console.log()
    }

}

class Professor extends Pessoa{
    constructor(nome, idade, dataNasc, salario, materia,){
        super(nome, idade, dataNasc);    
        this.salario = salario
        this.materia = materia
    }

    apresetar(){
        console.log(`Olá, me chamo ${this.nome}, Sou Professor de ${this.materia}`)
    }

}

let novaPessoa;

let nomePessoa = prompt("Digite o seu nome: ");
let idadePessoa = parseInt(prompt("Digite o sua idade: "));
let dataNascPessoa = prompt("Digite sua data de nascimento no formato AAAA/MM/DD: ");



let alunoProfessorverify = prompt("Você é Aluno ou Professor (Professor: 1|Aluno: 2): ");
if(alunoProfessorverify == 1){
   let salario = prompt("Digite seu salario (Ex: 2000,00)");
   let materia = prompt("Digite sua Materia/Disciplina: ")

    novaPessoa = new Professor(
        nomePessoa,
        idadePessoa,
        dataNascPessoa,
        salario,
        materia
        
    );

} else if(alunoProfessorverify == 2) {
    let raAluno = prompt("DIgite seu Registro de Aluno: ")
    novaPessoa = new Aluno(
         nomePessoa,
        idadePessoa,
        dataNascPessoa,
        raAluno,
        
    );
} else {
    console.log("Digite uma entrada valida!!")
}


console.log(novaPessoa)

//criando o objeto
// const novaPessoa = new Pessoa(
//     nomePessoa,
//     idadePessoa,
//     dataNascPessoa,
//     senhaPessoa,
//     palavraChavePessoa
// );

//aciona a função do objeto já criado
//novaPessoa.apresentar();
//acionando ver a senha
//novaPessoa.senha

//exibir todo o objeto
//console.log(novaPessoa);

novaPessoa.apresentar();