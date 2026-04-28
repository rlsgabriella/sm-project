# 📀 SocialFlow® - Client Experience Platform

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

A **SocialFlow®** é uma plataforma exclusiva de gestão e entrega de conteúdo para clientes premium. O projeto combina uma interface de alta conversão com uma área logada personalizada, inspirada na estética de álbuns de vinil e interfaces de streaming (estilo Netflix), focada na explicação de serviços e entrega de conteúdos estratégicos.

---

## 🚀 Funcionalidades

### 🌐 Landing Page Premium
* Interface **Dark Mode** com grid dinâmico.
* Tipografia sofisticada com contraste de estilos (ExtraBold e Italic).
* Navegação fluida focada em conversão e autoridade visual.

### 🔐 Sistema de Autenticação Restrito
* **Acesso Controlado:** Login e senha geridos administrativamente para uma base selecionada de 6 utilizadores iniciais.
* **Rotas Protegidas:** Segurança via React Router, impedindo o acesso à área interna sem autenticação válida.
* **Gestão de Sessão:** Persistência de login via `localStorage` para manter o utilizador ligado.

### 🎥 Dashboard "Vinyl & Stream"
* **Experiência Visual:** Interface assimétrica com um disco de vinil interativo que simboliza a "tracklist" de serviços e aulas.
* **Netflix Style:** Organização de vídeos por módulos com scroll horizontal e cards interativos.
* **Player Integrado:** Reprodução de vídeos não listados do YouTube através da biblioteca `react-player`.
* **Micro-interações:** Animações de rotação de disco e transições suaves entre páginas utilizando Framer Motion.

---

## 🛠️ Tecnologias Utilizadas

* **Core:** React.js + TypeScript + Vite.
* **Estilização:** Tailwind CSS & CSS Modules.
* **Animações:** Framer Motion.
* **Ícones:** Lucide React.
* **Player de Vídeo:** React Player.
* **Roteamento:** React Router DOM.

---

## 📦 Estrutura de Pastas

```text
src/
 ├── assets/          # Imagens, logos e assets visuais (textura de vinil)
 ├── components/      # Componentes reutilizáveis (Botões, Modal, Layout)
 ├── data/            # Mock de utilizadores autorizados e base de vídeos
 ├── pages/           # Landing Page, Login e Dashboard (Área do Cliente)
 ├── routes/          # Configuração de rotas privadas e públicas
 └── styles/          # Ficheiros de estilo globais (CSS Variables & Tailwind)
