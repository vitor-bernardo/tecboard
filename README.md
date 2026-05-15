# Tecboard 🎯
 
Projeto desenvolvido acompanhando o curso **React 19: JSX, Componentes, Form Action e useState** da [Alura](https://www.alura.com.br/).
 
## Sobre o projeto
 
O Tecboard é uma plataforma de eventos de tecnologia onde é possível criar e visualizar eventos organizados por temas como front-end, back-end, devops, inteligência artificial, entre outros.
 
## Funcionalidades
 
- Listagem de temas de tecnologia
- Criação de eventos via formulário
- Exibição dos eventos agrupados por tema
- Atualização reativa da tela ao adicionar novos eventos
## Conceitos praticados
 
- Criação e composição de componentes React
- JSX e renderização condicional
- Props e passagem de dados entre componentes
- Gerenciamento de estado com `useState`
- Formulários com `form action` (React 19)
- Imutabilidade de estado (spread operator em vez de `push`)
- Listagem com `.map()` e `.filter()`
## Tecnologias
 
- [React 19](https://react.dev/)
- [Vite](https://vitejs.dev/)
- CSS Modules
## Como rodar
 
```bash
# Instalar dependências
npm install
 
# Rodar em desenvolvimento
npm run dev
 
# Gerar build de produção
npm run build
 
# Visualizar o build localmente
npm run preview
```
 
## Estrutura de componentes
 
```
src/
├── components/
│   ├── Banner/
│   ├── Botao/
│   ├── CardEvento/
│   ├── CampoDeEntrada/
│   ├── CampoDeFormulario/
│   ├── FormularioDeEvento/
│   ├── Label/
│   ├── Select/
│   ├── Tema/
│   └── TituloFormulario/
├── App.jsx
├── App.css
└── main.jsx
```
 
## Curso
 
[React 19: JSX, Componentes, Form Action e useState — Alura](https://www.alura.com.br/)