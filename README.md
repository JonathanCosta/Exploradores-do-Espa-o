# Exploradores do Espaço: Sistema Solar

Um jogo educativo interativo e progressivo desenvolvido como **PWA (Progressive Web App)**, focado em ensinar sobre os planetas do sistema solar de forma lúdica e acessível para crianças.

## Sobre o Projeto

O **Exploradores do Espaço** foi criado com o objetivo de unir tecnologia e educação. O projeto utiliza elementos visuais espaciais, efeitos sonoros imersivos e recursos de acessibilidade (como síntese de voz) para ajudar no processo de aprendizagem e alfabetização.

### Funcionalidades
- **Módulo Aprender:** Curiosidades narradas sobre cada planeta.
- **Quiz Interativo:** Três modos de jogo (Escrita, Escolha de Nome e Identificação Visual).
- **Acessibilidade:** Integração com a Web Speech API para leitura de textos.
- **Modo Offline:** Armazena os arquivos do app em cache via Service Worker; recursos de CDN ainda dependem de conexão.
- **Interface Gamificada:** Sistema de pontuação, animações fluidas e efeitos de confete.

## Tecnologias Utilizadas

- **Frontend:** HTML5, Tailwind CSS (via CDN) e JavaScript.
- **PWA:** Web App Manifest e Service Workers para instalação e cache offline.
- **Animações:** CSS Keyframes e Tailwind Arbitrary Values.
- **Áudio:** Web Audio API (para trilha sonora procedural) e SpeechSynthesis.

## Estrutura de Arquivos

```text
├── index.html          # Estrutura principal, estilos e lógica do jogo
├── manifest.json       # Configurações de instalação do PWA
├── service-worker.js   # Gerenciamento de cache e funcionamento offline
├── browserconfig.xml   # Configurações para tiles do Windows
├── logo.png            # Identidade visual do projeto
└── favicon.ico         # Ícone de navegação
````