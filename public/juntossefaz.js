
const axios = require('axios');

async function createPayment(payload) {
    const baseURL = process.env.JUNTOS_SE_FAZ_BASE_URL;
    const token = process.env.JUNTOS_SE_FAZ_TOKEN;

    if (!baseURL || !token ||
        token === 'COLOQUE_SEU_TOKEN_STAGING') {
        const error = new Error(
            'Credenciais do Juntos Se Faz não configuradas.'
        );
        error.code = 'GATEWAY_NOT_CONFIGURED';
        throw error;
    }

    const response = await axios.post(
        `${baseURL.replace(/\/$/, '')}/payments`,
        payload,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                'Content-Type': 'application/json',
                Accept: 'application/json'
            },
            timeout: 10000
        }
    );

    return response.data;
}

module.exports = { createPayment };
