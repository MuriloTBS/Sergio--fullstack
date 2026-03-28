#  API Full-Stack: Loja de Carros (Arquitetura Híbrida)

Este é um projeto de uma API RESTful desenvolvida em **Node.js**, utilizando uma arquitetura de banco de dados híbrida e totalmente conteinerizada com **Docker**.

##  Tecnologias Utilizadas

* **Node.js & Express:** Construção da API e roteamento.
* **MySQL (Relacional):** Armazenamento estruturado dos veículos (CRUD principal).
* **MongoDB (NoSQL):** Sistema de auditoria e registro automático de logs (histórico de ações).
* **Docker & Docker Compose:** Orquestração da infraestrutura (API, MySQL e MongoDB rodando em rede interna).

##  Como a Arquitetura Funciona

Sempre que um novo veículo é cadastrado ou consultado no MySQL, a API assincronamente dispara um registro no MongoDB salvando a data, a ação e os detalhes do evento, garantindo total rastreabilidade do sistema.

##  Como Executar o Projeto

1. Certifique-se de ter o **Docker** e o **Docker Desktop** instalados na sua máquina.
2. Clone este repositório:
   ```bash
   git clone [https://github.com/MuriloTBS/Sergio--fullstack.git](https://github.com/MuriloTBS/Sergio--fullstack.git)
