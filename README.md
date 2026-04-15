# Aula Node.js + Supabase

API de gerenciamento de tarefas — projeto da aula de Back-End com Node.js.

---

## Como rodar (siga a ordem!)

**1. Abrir o Codespace**

Clique no botão verde **Code** > aba **Codespaces** > **Create codespace on main**  
Aguarde 1 a 2 minutos enquanto o ambiente é criado.

**2. Instalar as dependências**

No terminal que aparece na parte de baixo, execute:

```
npm install
```

Aguarde aparecer "added X packages".

**3. Criar o arquivo .env**

```
cp .env.example .env
```

**4. Preencher o .env**

Abra o arquivo `.env` na barra lateral e substitua os valores com as credenciais que o professor vai passar:

```
SUPABASE_URL=https://xxxxxxxx.supabase.co
SUPABASE_KEY=eyJxxxxxxxxxxxxxxxxxx
```

**5. Rodar o servidor**

```
node server.js
```

Deve aparecer: `Servidor rodando na porta 3000`

**6. Abrir no navegador**

Clique na notificação "Port 3000 is available" ou vá na aba **Ports** e clique na URL.

---

## Rotas disponíveis

| Método | Rota           | O que faz                              |
|--------|----------------|----------------------------------------|
| GET    | /              | Confirma que o servidor está no ar     |
| GET    | /tarefas       | Lista todas as tarefas                 |
| GET    | /tarefas/:id   | Busca uma tarefa pelo ID               |
| POST   | /tarefas       | Cria uma nova tarefa                   |
| PUT    | /tarefas/:id   | Atualiza uma tarefa existente          |
| DELETE | /tarefas/:id   | Remove uma tarefa                      |

---

## Como testar com Thunder Client

Instale a extensão **Thunder Client** no VS Code (ícone de raio na barra lateral).

**Testar GET — listar tarefas:**
- Method: `GET`
- URL: `https://sua-url-codespaces-3000.app.github.dev/tarefas`

**Testar POST — criar tarefa:**
- Method: `POST`
- URL: `.../tarefas`
- Aba Body > JSON:
```json
{ "titulo": "Minha nova tarefa" }
```

**Testar PUT — atualizar tarefa:**
- Method: `PUT`
- URL: `.../tarefas/1`
- Aba Body > JSON:
```json
{ "titulo": "Tarefa atualizada", "feito": true }
```

**Testar DELETE — remover tarefa:**
- Method: `DELETE`
- URL: `.../tarefas/1`

---

## Comandos úteis

| Comando                  | O que faz                              |
|--------------------------|----------------------------------------|
| `node -v`                | Ver versão do Node instalado           |
| `npm install`            | Instalar as dependências               |
| `node server.js`         | Rodar o servidor                       |
| `Ctrl + C`               | Parar o servidor                       |
| `cp .env.example .env`   | Criar o .env a partir do exemplo       |

---

## Desafio para casa

A rota `DELETE /tarefas/:id` já está implementada no `server.js`.  
Seu desafio é entender como ela funciona e criar uma **rota extra**:

```
PATCH /tarefas/:id/concluir
```

Essa rota deve marcar uma tarefa como `feito: true` sem precisar passar o título no body.

**Dica:** use `.update({ feito: true })` no Supabase.
