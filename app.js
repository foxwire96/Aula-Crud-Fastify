const fastify = require('fastify')();
const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// Criar um novo usuário
fastify.post('/users', async (request, reply) => {
  const { name, email } = request.body;

  try {
    const user = await prisma.user.create({
      data: {
        name,
        email
      }
    });
    reply.code(201).send(user);
  } catch (error) {
    reply.code(400).send({ message: 'Erro ao criar usuário', error: error.message });
  }
});

// Listar todos os usuários
fastify.get('/users', async (request, reply) => {
  try {
    const users = await prisma.user.findMany();
    reply.send(users);
  } catch (error) {
    reply.code(500).send({ message: 'Erro ao listar usuários', error: error.message });
  }
});

// Obter um usuário pelo ID
fastify.get('/users/:id', async (request, reply) => {
  const { id } = request.params;
  try {
    const user = await prisma.user.findUnique({
      where: {
        id: parseInt(id)
      }
    });

    if (!user) {
      return reply.code(404).send({ message: 'Usuário não encontrado' });
    }

    reply.send(user);
  } catch (error) {
    reply.code(500).send({ message: 'Erro ao buscar usuário', error: error.message });
  }
});

// Atualizar um usuário
fastify.put('/users/:id', async (request, reply) => {
  const { id } = request.params;
  const { name, email } = request.body;

  try {
    const user = await prisma.user.update({
      where: { id: parseInt(id) },
      data: { name, email }
    });
    reply.send(user);
  } catch (error) {
    reply.code(400).send({ message: 'Erro ao atualizar usuário', error: error.message });
  }
});

// Deletar um usuário
fastify.delete('/users/:id', async (request, reply) => {
  const { id } = request.params;

  try {
    await prisma.user.delete({
      where: { id: parseInt(id) }
    });
    reply.code(204).send();
  } catch (error) {
    reply.code(404).send({ message: 'Usuário não encontrado', error: error.message });
  }
});

// Iniciar o servidor Fastify
const start = async () => {
  try {
    await fastify.listen({
      port: 3000,
      host: '0.0.0.0'  // Permite acesso externo, use 'localhost' se preferir
    });
    console.log('Servidor rodando em http://localhost:3000');
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

start();


