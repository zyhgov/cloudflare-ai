// workers/ai-gateway/src/index.ts

// 1. 定义 Worker 环境变量的接口 (用于 env 对象)
interface Env {
	CF_ACCOUNT_ID: string;
	CF_WORKERS_AI_TOKEN: string; // Secret 密钥，通过 wrangler secret 注入
}

// 2. 定义 Cloudflare AI 响应的数据结构
interface AiResult {
    result: {
        response: string; // 模型的回复内容，这是我们需要的
    };
    success: boolean;
    errors: any[];
    messages: any[];
}

// 代理 Worker AI 调用的核心逻辑
async function handleAiRequest(request: Request, env: Env): Promise<Response> {
	// 允许 OPTIONS 预检请求 (CORS)
    if (request.method === 'OPTIONS') {
        return new Response(null, {
            headers: {
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'POST, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type',
                'Access-Control-Max-Age': '86400', 
            },
        });
    }

	if (request.method !== 'POST') {
		return new Response('Method Not Allowed', { status: 405 });
	}

	try {
		const requestBody = await request.json() as { model: string; prompt: string };
		const { model, prompt } = requestBody;

		if (!model || !prompt) {
			return new Response('Missing model or prompt in request body', { status: 400 });
		}
		
		// 1. 构建 Cloudflare AI API 的完整 URL
		const apiEndpoint = `https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/ai/run/${model}`;

		// 2. 构建 API 请求体
		const aiRequestBody = {
			messages: [{ role: "user", content: prompt }]
		};

		// 3. 发送请求到 Cloudflare AI，使用 Secret Token
		const aiResponse = await fetch(apiEndpoint, {
			method: 'POST',
			headers: {
				'Authorization': `Bearer ${env.CF_WORKERS_AI_TOKEN}`, 
				'Content-Type': 'application/json',
			},
			body: JSON.stringify(aiRequestBody),
		});

		if (!aiResponse.ok) {
			const errorText = await aiResponse.text();
			return new Response(`AI API failed: ${aiResponse.status} - ${errorText}`, { 
                status: 500, 
                headers: { 'Access-Control-Allow-Origin': '*' } 
            });
		}

		// 4. 解析 AI 响应，并强制转换为我们定义的 AiResult 类型，消除 "未知" 警告
		const aiResult = (await aiResponse.json()) as AiResult;
		const aiContent = aiResult.result.response;

		return new Response(JSON.stringify({ content: aiContent }), {
			headers: { 
				'Content-Type': 'application/json',
				'Access-Control-Allow-Origin': '*', // 启用 CORS
			},
			status: 200,
		});

	} catch (error) {
		console.error('Processing error:', error);
		return new Response('Internal Server Error', { 
            status: 500, 
            headers: { 'Access-Control-Allow-Origin': '*' } 
        });
	}
}

// Worker 入口
export default {
	async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
		return handleAiRequest(request, env);
	},
};