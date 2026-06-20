# ConnectApp - Sistema Integrado Responsivo

Esse projeto é uma aplicação web responsiva que eu desenvolvi usando React para o frontend e Tailwind CSS para a estilização, conectando direto com a API do backend. O sistema conta com login por token JWT, proteção de rotas e as operações completas de CRUD tanto para os itens quanto para os usuários. Para finalizar, toda a aplicação foi configurada e rodada dentro de containers isolados usando Docker e Docker Compose.

##  Tecnologias Utilizadas

* **Frontend:** React, Vite, Tailwind CSS, Axios.
* **Backend (Mock):** Node.js, Express, CORS.
* **Orquestração:** Docker e Docker Compose.

---

##  Como Executar a Aplicação Completa

Toda a infraestrutura do projeto foi configurada para subir automaticamente.

### Pré-requisitos
* Ter o **Docker** e o **Docker Compose** instalados na máquina.

### Passo a Passo

1. Abra o terminal na pasta raiz do projeto (`ConnectApp`).

2. Execute o comando abaixo para construir as imagens e iniciar os containers:
   ```bash
   docker-compose up --build
