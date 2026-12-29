# Prod. Mandakaru — Workspace 3.0

Painel interno da Prod. Mandakaru, com navegação por repartições, gestão de projetos e tarefas, inventário, compras parceladas e contas individuais.

- **Site estático:** `docs/` contém HTML, CSS, JS e a identidade visual em SVG. Sem build.
- **Autenticação e dados:** Supabase Auth + PostgreSQL com RLS. Não use `localStorage` para sincronização.
- **Admin:** única conta que pode alterar peças, preços, projetos, tarefas, atribuições e cargos.
- **Equipe:** cadastro por e-mail e senha, confirmação e aprovação pela admin; pode acompanhar e atualizar apenas o progresso das próprias tarefas.
- **Deploy:** a pasta de publicação é `docs`, conforme `netlify.toml`. A configuração real do ambiente publicado e o Supabase existente devem ser preservados.

**Antes de publicar, leia [CONFIGURAR_GITHUB.md](CONFIGURAR_GITHUB.md).**

## Estrutura

```text
mandakaru-workspace/
  docs/
    index.html
    app.js
    styles.css
    config.js
    assets/brand/  # logos claras e escuras
  supabase/
    schema.sql                 # projeto novo
    migrar_2_1_para_3_0.sql   # banco existente 2.1
  CONFIGURAR_GITHUB.md
```

## Cuidados

- `config.js` deve conter somente a URL e a **publishable/anon key** do Supabase. Nunca insira senha, token pessoal, secret key ou `service_role` no repositório.
- A segurança de edição é controlada nas políticas SQL, não apenas no JavaScript.
- Não execute o arquivo de migração por cima do `schema.sql` num banco vazio; o `schema.sql` já inclui as extensões do 3.0.
- Faça backup JSON antes de migrar a versão que já esteja em uso.
- Para publicar como aplicativo comercial no futuro, confira as regras de GitHub Pages; recomenda-se hospedar a partir do mesmo repositório em um serviço de static hosting apropriado.

## Repartições

- **Início:** visão geral, prioridades e minhas tarefas.
- **Estratégia:** objetivos, planejamento, jornada de entrega e decisões.
- **Comercial:** estrutura de CRM, agenda, propostas, negociações, contratos e clientes.
- **Operacional:** projetos, demandas, tarefas, calendário, entregas, aprovações e capacidade.
- **Financeiro:** parcelas do setup e estrutura de indicadores empresariais.
- **Infraestrutura:** inventário, computadores, compras e missões.
- **Organização:** equipe, cargos, permissões documentadas, histórico e configurações.

Os módulos novos sem fonte integrada são identificados como estrutura planejada; traços não significam resultado zero. As permissões técnicas e os módulos existentes continuam a usar o mesmo Supabase.

## Validação da atualização

- Navegação desktop e mobile revisada em modo isolado.
- Acesso, aprovação, administração e atualização de progresso verificados com dados simulados em ambiente de teste.
- Não é necessária uma migração SQL para esta atualização de interface. O login real, as políticas do banco já implantado e o deploy precisam de homologação no ambiente publicado.

O inventário e as tarefas não têm registros embutidos no JavaScript público. O fluxo de importação JSON permanece disponível à administração para banco vazio; os registros existentes não são alterados.
