# PRD - Launch Elite Landing Page

## Data: 12/03/2026

## Problem Statement Original
Criar uma Landing Page de alta conversão em HTML5, CSS3 e JS Vanilla.
- Tema: Dark mode (#000000) com Roxo Neon (#8A2BE2)
- Estrutura: Header Fixo, Hero Section, Seção "Para quem é?", Formulário WhatsApp
- Evento: 18/03/2026 às 20h
- Organizador: Jonathan Santos
- WhatsApp: (11) 95135-8956

## User Personas
1. **Web Designers** - Profissionais que querem dominar landing pages de conversão
2. **Designers** - Criativos expandindo para o digital
3. **Coprodutores** - Parceiros de lançamentos digitais

## Core Requirements
- [x] Dark mode com tema roxo neon
- [x] Header fixo com cronômetro regressivo
- [x] Hero section com CTA principal
- [x] Seção "Para quem é?" com 3 colunas
- [x] Formulário WhatsApp com validação
- [x] Design responsivo (mobile-first)
- [x] Single page HTML/CSS/JS

## Tech Stack
- HTML5
- CSS3 (Custom, sem framework)
- JavaScript Vanilla
- Fonts: Montserrat + Inter (Google Fonts)
- Icons: Lucide Icons
- Server: Serve (npm package)

## What's Been Implemented (12/03/2026)
1. **Header Fixo** - Cronômetro funcional até 18/03/2026 20:00 BRT
2. **Hero Section** - Título, subtítulo "Seja Elite", badge "Evento Online e Gratuito"
3. **Seção Organizador** - Foto Jonathan Santos com efeito glow circular
4. **Seção "Para quem é?"** - Grid 3 colunas com cards e ícones
5. **Formulário WhatsApp** - Validação JS (nome 3+ chars, telefone 10-11 dígitos)
6. **Redirecionamento** - wa.me/5511951358956 com mensagem personalizada
7. **Responsividade** - Mobile-first, funciona em todos os tamanhos

## Files Structure
```
/app/frontend/public/
├── index.html    # Single page HTML
├── styles.css    # Custom CSS (12KB)
└── script.js     # Vanilla JS (5KB)
```

## Testing Results
- ✅ Countdown timer funcional
- ✅ CTAs scroll para formulário
- ✅ Validação de formulário
- ✅ Redirecionamento WhatsApp
- ✅ Layout responsivo
- ✅ Data-testid em todos elementos interativos

## P0 Features (Implemented)
- Cronômetro regressivo
- Formulário WhatsApp
- Design responsivo

## P1 Features (Backlog)
- Animações de entrada (fade-in sections)
- Tracker de conversão (Google Analytics/Facebook Pixel)
- Popup de saída (exit intent)

## P2 Features (Future)
- Depoimentos/Social proof
- FAQ section
- Video embed do Jonathan
- A/B testing de headlines

## Next Tasks
1. Adicionar pixel de conversão (Facebook/Google)
2. Implementar animações de scroll
3. Adicionar seção de depoimentos
