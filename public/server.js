
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const path = require('path');
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./swagger.json');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();

const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// Documentação Swagger
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

// Rota GET: listar pagamentos
app.get('/api/payments', async (req, res) => {
    try {
        const payments = await prisma.payment.findMany({
            orderBy: {
                createdAt: 'desc'
            }
        });

        return res.status(200).json(payments);

    } catch (error) {
        console.error('Erro ao buscar pagamentos:', error);

        return res.status(500).json({
            error: 'Erro ao buscar pagamentos.'
        });
    }
});

// Rota POST: criar pagamento local
app.post('/api/payments', async (req, res) => {
    try {
        const { amount, currency, reference, method } = req.body;

        const numericAmount = Number(amount);

        if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
            return res.status(422).json({
                error: 'invalid_amount'
            });
        }

        const novoPagamento = await prisma.payment.create({
            data: {
                amount: numericAmount,
                currency: currency || 'BRL',
                reference: reference || `ref-${Date.now()}`,
                method: method || 'pix',
                status: 'PENDING'
            }
        });

        return res.status(201).json(novoPagamento);

    } catch (error) {
        console.error('Erro ao criar pagamento:', error);

        return res.status(500).json({
            error: 'Erro ao criar pagamento.'
        });
    }
});

app.listen(PORT, () => {
    console.log(`PayFlow API rodando em http://localhost:${PORT}`);
    console.log(`Swagger UI em http://localhost:${PORT}/api-docs`);
});
