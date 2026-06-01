# QA Playwright Portfolio

Projeto de automacao de testes UI e API com Playwright + TypeScript, criado para demonstrar praticas de QA em arquitetura de testes, manutencao e confiabilidade de pipeline.

## Objetivo

Entregar uma base de automacao pronta para escalar, com foco em:

- cobertura funcional E2E (UI)
- validacao de contratos basicos de API
- estrutura limpa para manutencao de longo prazo
- execucao local e em CI

## Stack Tecnica

- Playwright Test
- TypeScript
- Page Object Model (POM)
- Fixtures customizadas
- GitHub Actions

## Arquitetura do Projeto

- `tests/ui`: cenarios E2E de interface
- `tests/api`: cenarios de API
- `pages`: Page Objects para encapsular seletores e acoes
- `fixtures`: setup reutilizavel de testes
- `utils`: dados auxiliares e suporte
- `.github/workflows`: pipeline de CI

## Casos de Teste Implementados

### UI

- validacao de carregamento da homepage
- validacao de CTA principal
- navegacao para pagina de introducao

### API

- chamada GET de usuarios
- validacao de status code e formato basico da resposta

## Qualidade e Boas Praticas Aplicadas

- separacao clara entre camada de teste e camada de pagina (POM)
- reutilizacao via fixtures
- organizacao por tipo de teste (UI/API)
- workflow de CI para execucao automatica e publicacao de relatorio

## Como Executar Localmente

```bash
npm install
npx playwright test
```

Execucao por escopo:

```bash
npx playwright test tests/ui
npx playwright test tests/api
```

Abrir relatorio HTML:

```bash
npx playwright show-report
```

## CI (GitHub Actions)

Pipeline configurada para:

- `push` em `main`/`master`
- `pull_request` para `main`/`master`
- disparo manual com `workflow_dispatch`

Workflow: `.github/workflows/playwright.yml`

Execucao por tags:

```bash
npx playwright test --grep @smoke
npx playwright test --grep @regression
```

## Autor

Huelfreitas
