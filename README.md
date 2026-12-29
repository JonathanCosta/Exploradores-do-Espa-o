# Exploradores do Espaço: Sistema Solar

Um jogo educativo interativo e progressivo desenvolvido como **PWA (Progressive Web App)**, focado em ensinar sobre os planetas do sistema solar de forma lúdica e acessível para crianças.

## Sobre o Projeto

O **Exploradores do Espaço** foi criado com o objetivo de unir tecnologia e educação. O projeto utiliza elementos visuais espaciais, efeitos sonoros imersivos e recursos de acessibilidade (como síntese de voz) para ajudar no processo de aprendizagem e alfabetização.

### Funcionalidades
- **Módulo Aprender:** Curiosidades narradas sobre cada planeta.
- **Quiz Interativo:** Três modos de jogo (Escrita, Escolha de Nome e Identificação Visual).
- **Acessibilidade:** Integração com a Web Speech API para leitura de textos.
- **Modo Offline:** Funciona sem internet e sem CDN. Todos os estilos, fontes do sistema, ícones e arquivos do app são locais e ficam armazenados em cache pelo Service Worker.
- **Interface Gamificada:** Sistema de pontuação, animações fluidas e efeitos de confete.

## Tecnologias Utilizadas

- **Frontend:** HTML5, CSS próprio no `index.html` e JavaScript, sem dependências externas.
- **PWA:** Web App Manifest e Service Worker para instalação e cache offline.
- **Animações:** CSS Keyframes e utilitários CSS locais.
- **Áudio:** Web Audio API (para trilha sonora procedural) e SpeechSynthesis.

## Testes

Os testes usam o Node test runner, sem instalar pacotes:

```bash
npm test
# ou
node --test
```

## Estrutura de Arquivos

```text
├── index.html              # Estrutura principal, estilos locais e lógica do jogo
├── manifest.json           # Configurações de instalação do PWA
├── service-worker.js       # Gerenciamento de cache e funcionamento offline
├── package.json            # Atalho `npm test`, sem dependências
├── test/assets.test.js     # Testes de assets e modo offline
├── .github/workflows/      # CI leve com Node do runner
├── icons/                  # Ícones referenciados pelo app e pelo manifest
└── favicon.ico             # Ícone de navegação
```