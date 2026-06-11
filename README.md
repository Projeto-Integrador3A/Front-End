# Todo Minimalista - Frontend

Aplicativo mobile de lista de tarefas desenvolvido com React Native e Expo, integrado com uma API REST.

## Tecnologias
- React Native
- Expo
- React Navigation
- Axios
- AsyncStorage
- Context API

## Pré-requisitos
- Node.js instalado
- Expo Go instalado no celular (ou emulador Android/iOS)

## Como rodar o projeto

### 1. Clonar o repositório
```bash
git clone https://github.com/Projeto-Integrador3A/Front-End
cd todo-minimalista
```

### 2. Entrar na branch final
```bash
git checkout final
```

### 3. Instalar as dependências
```bash
npm install
```

### 4. Rodar o projeto
```bash
npx expo start
```

### 5. Abrir no celular ou emulador
- **Celular:** Escaneia o QR Code com o app Expo Go
- **Emulador Android:** Aperta `a` no terminal

## Funcionalidades
- Cadastro de usuário
- Login com autenticação JWT
- Listagem de tarefas por data
- Adicionar tarefa com título e data
- Marcar tarefa como concluída
- Deletar tarefa
- Modal com dados do usuário
- Logout
- Pull to refresh

## Estrutura do projeto
```bash
todo-minimalista/
├── context/
│   ├── AuthContext.js   → gerencia login, logout e token
│   └── TaskContext.js   → gerencia as tarefas integradas com a API
├── screens/
│   ├── LoginScreen.js   → tela de login
│   ├── RegisterScreen.js → tela de cadastro
│   ├── HomeScreen.js    → tela principal com calendário e tarefas
│   ├── AddTaskScreen.js → tela de adicionar tarefa
│   └── WeekScreen.js    → tela de visão semanal
├── services/
│   └── api.js           → configuração da conexão com a API
├── App.js               → navegação e providers
├── app.json
└── index.js
```
## API
O app consome a API REST hospedada no Render:
```bash
https://todo-backend-oiwu.onrender.com
```
> ⚠️ O plano gratuito do Render hiberna após inatividade. A primeira requisição pode demorar até 50 segundos.

## Observações
- As tarefas são salvas por usuário, cada conta tem sua própria lista
- Os dados ficam salvos no banco de dados PostgreSQL na nuvem (Neon)
