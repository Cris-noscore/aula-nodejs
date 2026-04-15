require('dotenv').config()
const express = require('express')
const { createClient } = require('@supabase/supabase-js')

const app = express()
app.use(express.json())

// Conexão com o Supabase
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
)

// -------------------------------------------------------
// GET / — rota inicial para confirmar que o servidor está no ar
// -------------------------------------------------------
app.get('/', (req, res) => {
  res.json({ mensagem: 'Servidor rodando! Acesse /tarefas' })
})

// -------------------------------------------------------
// GET /tarefas — listar todas as tarefas
// -------------------------------------------------------
app.get('/tarefas', async (req, res) => {
  const { data, error } = await supabase
    .from('tarefas')
    .select('*')
    .order('created_at', { ascending: true })

  if (error) return res.status(500).json({ erro: error.message })
  res.json(data)
})

// -------------------------------------------------------
// GET /tarefas/:id — buscar uma tarefa pelo ID
// -------------------------------------------------------
app.get('/tarefas/:id', async (req, res) => {
  const { id } = req.params

  const { data, error } = await supabase
    .from('tarefas')
    .select('*')
    .eq('id', id)
    .single()

  if (error) return res.status(404).json({ erro: 'Tarefa não encontrada' })
  res.json(data)
})

// -------------------------------------------------------
// POST /tarefas — criar uma nova tarefa
// -------------------------------------------------------
app.post('/tarefas', async (req, res) => {
  const { titulo } = req.body

  if (!titulo) {
    return res.status(400).json({ erro: 'O campo titulo é obrigatório' })
  }

  const { data, error } = await supabase
    .from('tarefas')
    .insert([{ titulo, feito: false }])
    .select()

  if (error) return res.status(500).json({ erro: error.message })
  res.status(201).json(data[0])
})

// -------------------------------------------------------
// PUT /tarefas/:id — atualizar uma tarefa existente
// -------------------------------------------------------
app.put('/tarefas/:id', async (req, res) => {
  const { id } = req.params
  const { titulo, feito } = req.body

  const { data, error } = await supabase
    .from('tarefas')
    .update({ titulo, feito })
    .eq('id', id)
    .select()

  if (error) return res.status(500).json({ erro: error.message })
  res.json(data[0])
})

// -------------------------------------------------------
// DELETE /tarefas/:id — remover uma tarefa
// -------------------------------------------------------
app.delete('/tarefas/:id', async (req, res) => {
  const { id } = req.params

  const { error } = await supabase
    .from('tarefas')
    .delete()
    .eq('id', id)

  if (error) return res.status(500).json({ erro: error.message })
  res.json({ mensagem: 'Tarefa deletada com sucesso' })
})

// -------------------------------------------------------
// Iniciar o servidor
// -------------------------------------------------------
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`)
})
