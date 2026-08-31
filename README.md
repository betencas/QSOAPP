# QSO Log

Aplicação web de registo de contactos de rádio amador (QSO), 100% client-side — sem servidor, sem base de dados. Os dados ficam guardados no `localStorage` do navegador.

## Funcionalidades

- Registo de contactos: data, hora, indicativo, banda, modo, frequência, RST enviado/recebido e notas
- Validação de dados no formulário (indicativo, frequência, RST, datas)
- Tabela de contactos ordenável por data/hora, indicativo, banda, modo e frequência
- Pesquisa por indicativo/notas e filtros por banda, modo e intervalo de datas
- Exportação para CSV
- Tema claro/escuro (com deteção automática da preferência do sistema)
- Interface responsiva

## Tecnologia

- React 19 + Vite
- Tailwind CSS v4
- Persistência via `localStorage`

## Desenvolvimento

```bash
npm install
npm run dev      # servidor de desenvolvimento
npm run build    # build de produção
npm run lint     # oxlint
```
