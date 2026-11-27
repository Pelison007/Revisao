
# 📦 Guia: Como receber e integrar o Backend do professor

Este guia explica como trazer o backend disponibilizado pelo professor para o computador e preparar o projeto para execução.

## 1. Antes de começar

Verificar como o professor disponibilizou o backend:

- [ ] Pelo GitHub (mesmo repositório).
- [ ] Pelo GitHub (outro repositório).
- [ ] Por arquivo ZIP ou pasta.

Antes de qualquer alteração, verificar se o projeto está atualizado e sem modificações pendentes:

```bash
git status
```

---

## 2. Caso o professor disponibilize pelo GitHub (mesmo repositório)

Se o professor adicionar o backend na branch principal (`main`):

```bash
git switch main
git pull origin main
```

Se ele criar uma nova branch:

```bash
git fetch origin
git branch -a
```

Entrar na branch disponibilizada:

```bash
git switch -c nome-da-branch origin/nome-da-branch
```

---

## 3. Caso o professor disponibilize outro repositório

Clonar o repositório:

```bash
git clone LINK_DO_REPOSITORIO
```

Entrar na pasta criada:

```bash
cd NOME_DO_PROJETO
```

Abrir o projeto no VS Code:

```bash
code .
```

---

## 4. Caso o professor disponibilize um arquivo ZIP

1. Baixar o arquivo disponibilizado.
2. Extrair o conteúdo.
3. Verificar os arquivos e pastas do backend.
4. Colocar os arquivos na estrutura correta do projeto.
5. Abrir a pasta no VS Code.

**Atenção:** não substituir arquivos existentes sem verificar se possuem alterações importantes.

---

## 5. Configurar o Backend (.NET)

Entrar na pasta do backend:

```bash
cd Api
```

Restaurar as dependências:

```bash
dotnet restore
```

Aplicar as migrations ao banco de dados:

```bash
dotnet ef database update
```

Executar o backend:

```bash
dotnet watch run
```

---

## 6. Configurar o Frontend (React)

Entrar na pasta do frontend:

```bash
cd frontEnd
```

Instalar as dependências:

```bash
npm install
```

Executar o frontend:

```bash
npm start
```

---

## 7. Verificações finais

Depois de integrar o backend, verificar:

- [ ] O backend inicia sem erros.
- [ ] O banco de dados está funcionando.
- [ ] A API responde corretamente.
- [ ] O frontend consegue acessar a API.
- [ ] As rotas utilizadas pelo React estão corretas.
- [ ] O CORS está configurado corretamente.

---

## 8. Principais comandos

| Comando | Função |
|---|---|
| `git status` | Verifica alterações locais |
| `git fetch origin` | Busca atualizações do GitHub |
| `git pull origin main` | Atualiza a branch principal |
| `git clone` | Clona outro repositório |
| `dotnet restore` | Restaura dependências .NET |
| `dotnet ef database update` | Aplica migrations |
| `dotnet watch run` | Executa o backend |
| `npm install` | Instala dependências React |
| `npm start` | Executa o frontend |
| `npm ci` | Instala as dependências exatamente nas versões registradas no `package-lock.json`; use quando quiser reproduzir o ambiente configurado pelo professor. |

---

## ⚠️ Observações importantes

- Não executar `git pull` sem saber em qual branch o backend foi disponibilizado.
- Não apagar arquivos existentes antes de conferir as diferenças.
- O `dotnet ef database update` depende de migrations disponíveis e da configuração correta do banco.
- Se o backend utilizar outra versão do .NET, pode ser necessário instalar o SDK correspondente.
- As URLs da API utilizadas no React podem precisar ser atualizadas.
- O procedimento exato depende de como o professor entregará o backend.

**Objetivo:** integrar o backend disponibilizado pelo professor ao projeto existente, preservando o frontend e as alterações já realizadas.
