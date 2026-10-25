# 🐾 PetCare — Sistema de Agendamento para Pet Shop

O **PetCare** é uma aplicação web desenvolvida para simular um sistema de agendamento de serviços para pet shops. O projeto foi criado com foco em organização, componentização, reutilização de código e boas práticas de desenvolvimento Front-End.

A aplicação permite visualizar serviços para animais de estimação, preencher um formulário de agendamento e consultar as funcionalidades disponíveis na interface.

## 🚀 Tecnologias utilizadas

- **Next.js** — framework React para aplicações web.
- **React** — construção de interfaces por componentes.
- **TypeScript** — tipagem estática para maior segurança e organização do código.
- **CSS Modules** — estilização modular dos componentes.
- **Lucide React** — biblioteca de ícones.
- **LocalStorage** — armazenamento local de dados no navegador, quando utilizado pela aplicação.

## ✨ Funcionalidades

- Página inicial com apresentação do PetCare.
- Exibição de serviços para animais de estimação.
- Formulário de agendamento.
- Navegação entre páginas.
- Página de confirmação.
- Área de dashboard.
- Componentes reutilizáveis.
- Organização dos estilos em módulos CSS.
- Estrutura preparada para facilitar futuras melhorias.

> Observação: as funcionalidades disponíveis dependem da implementação atual do projeto. O armazenamento local não substitui um banco de dados em produção.

## 📁 Estrutura do projeto

```text
petcare/
├── public/
│   └── images/
│       └── petcare-hero.png
├── src/
│   ├── app/
│   │   ├── confirm/
│   │   │   └── page.tsx
│   │   ├── dashboard/
│   │   │   └── page.tsx
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── AppointmentForm.tsx
│   │   ├── CTA.tsx
│   │   ├── Footer.tsx
│   │   └── Header.tsx
│   ├── data/
│   │   └── services.ts
│   ├── hooks/
│   │   └── useAppointments.ts
│   ├── lib/
│   │   └── storage.ts
│   └── styles/
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## ⚙️ Como executar o projeto

### Pré-requisitos

- Node.js instalado.
- npm instalado.
- Git instalado, caso queira clonar o repositório.

### 1. Clone o repositório

```bash
git clone https://github.com/diemeson-code/petcare.git
```

### 2. Entre na pasta

```bash
cd petcare
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Execute em ambiente de desenvolvimento

```bash
npm run dev
```

### 5. Acesse a aplicação

Abra o navegador e acesse:

```text
http://localhost:3000
```

## 🏗️ Gerando a versão de produção

Para verificar se o projeto está preparado para produção, execute:

```bash
npm run build
```

Para iniciar a aplicação em modo de produção, após a compilação, execute:

```bash
npm run start
```

## 📚 Aprendizados

O desenvolvimento do PetCare permite praticar conceitos importantes, como:

- Desenvolvimento de interfaces com React.
- Criação de aplicações utilizando Next.js.
- Uso de TypeScript em componentes.
- Separação de responsabilidades.
- Organização de arquivos e pastas.
- Gerenciamento de estado e formulários.
- Estilização com CSS Modules.
- Navegação entre rotas.
- Versionamento de código com Git e GitHub.
- Preparação e validação de uma aplicação para produção.

## 🔮 Melhorias futuras

- Implementar autenticação de usuários.
- Integrar um banco de dados.
- Criar um sistema de cadastro de tutores e animais.
- Permitir edição e cancelamento de agendamentos.
- Adicionar validações e tratamento de erros.
- Implementar uma API para gerenciamento dos agendamentos.
- Publicar a aplicação em uma plataforma de hospedagem.

## 👨‍💻 Autor

Desenvolvido por **Diemeson dos Santos** como projeto prático de desenvolvimento web.

Projeto criado com o objetivo de aprimorar conhecimentos em React, Next.js, TypeScript e arquitetura Front-End.

---

**PetCare — cuidado e praticidade para quem ama os animais.**
