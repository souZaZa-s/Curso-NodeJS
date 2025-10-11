/*DDL - Sigla para Data Definition Language
	Linguagem de Definição de Dados.
Ou seja, é usado para estruturar Bancos de dados com suas tabelas.*/

/*padrão de nomenclatura será: snake case*/
CREATE DATABASE db_biblioteca; -- comando que cria um banco de dados

USE db_library; -- comando que ultiliza um banco de dados ja criado

CREATE TABLE tb_users(
	user_id 	INT 			PRIMARY KEY	AUTO_INCREMENT, -- campo unico do cliente permitindo ser relacionado,
	nome 		VARCHAR(255) 	NOT NULL,
    bdate 		DATE 			NOT NULL,
	endereco 	VARCHAR(400) 	NOT NULL,
    telefone 	CHAR(13)		NULL,
    celular 	CHAR(14) 		NOT NULL,
    email 		VARCHAR(255) 	NOT NULL	UNIQUE,
    cpf			CHAR(14) 		NOT NULL	UNIQUE
    
   -- PRIMARY KEY(users_id, email, cpf)
);

CREATE TABLE tb_books(
	book_id INT				PRIMARY KEY		AUTO_INCREMENT,
	title 	CHAR(60) 		NOT NULL,
    author 	VARCHAR(255) 	NOT NULL,
    pdate 	DATE 			NOT NULL
);

SELECT * FROM tb_books; -- Comando para visualizar registros de uma tabela DQL

INSERT INTO tb_users(nome, bdate, endereco, telefone, celular, email, cpf) -- DML
VALUES ("Jose Felipe", "2003-11-2", "Tito, 800", NULL, "14998986108", "ronaldo@gmail", "000.707.070-70"); -- registrar dados na coluna

INSERT INTO tb_books(title, author, pdate)
VALUES ("Desenvolvimento web com PHP e MySQL", "Evaldo Junior Bento", "2021-07-16");
 

