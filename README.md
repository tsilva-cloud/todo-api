# API REST de tarefas em memoria

API simples em Node.js e Express para gerenciar tarefas em memoria. Os dados ficam disponiveis apenas enquanto o servidor estiver em execucao.

## Requisitos

- Node.js
- npm

## Como executar

Instale as dependencias:

```bash
npm install
```

Inicie a API:

```bash
npm start
```

Por padrao, o servidor fica disponivel em:

```text
http://localhost:3000
```

Tambem e possivel definir outra porta:

```bash
PORT=4000 npm start
```

No PowerShell:

```powershell
$env:PORT=4000; npm start
```

## Endpoints

### GET /tasks

Lista todas as tarefas cadastradas.

```bash
curl http://localhost:3000/tasks
```

Resposta de exemplo:

```json
[
  {
    "id": 1,
    "title": "Revisar documentacao",
    "completed": false,
    "createdAt": "2026-06-03T12:00:00.000Z"
  }
]
```

### POST /tasks

Cria uma nova tarefa. O campo `title` e obrigatorio.

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Revisar documentacao"}'
```

No PowerShell:

```powershell
$body = @{ title = "Revisar documentacao" } | ConvertTo-Json
Invoke-RestMethod -Uri "http://localhost:3000/tasks" -Method Post -ContentType "application/json" -Body $body
```

Resposta de exemplo:

```json
{
  "id": 1,
  "title": "Revisar documentacao",
  "completed": false,
  "createdAt": "2026-06-03T12:00:00.000Z"
}
```

Erro de validacao:

```bash
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{}'
```

```json
{
  "error": "O titulo da tarefa e obrigatorio."
}
```

### DELETE /tasks/:id

Remove uma tarefa pelo `id`.

```bash
curl -X DELETE http://localhost:3000/tasks/1
```

Quando a tarefa e removida, a API retorna `204 No Content`.
