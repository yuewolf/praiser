import { NextResponse } from 'next/server';

export async function POST(req: Request) {
    try {
        const { prompt, language } = await req.json();

        if (!prompt) {
            return NextResponse.json({ error: 'Prompt is required' }, { status: 400 });
        }

        // Strict Environment Variables
        const apiKey = process.env.AI_API_KEY;
        const apiUrl = process.env.AI_API_URL;
        const model = process.env.AI_MODEL;
        const systemPrompt = process.env.AI_SYSTEM_PROMPT;
        const userTemplate = process.env.AI_USER_PROMPT_TEMPLATE;

        // Validate configuration
        const missing = [];
        if (!apiKey) missing.push('AI_API_KEY');
        if (!apiUrl) missing.push('AI_API_URL');
        if (!model) missing.push('AI_MODEL');
        if (!systemPrompt) missing.push('AI_SYSTEM_PROMPT');
        if (!userTemplate) missing.push('AI_USER_PROMPT_TEMPLATE');

        if (missing.length > 0) {
            return NextResponse.json(
                { error: `Missing configuration: ${missing.join(', ')}. Please check your .env file.` },
                { status: 500 }
            );
        }

        // Construct User Prompt via Template
        const userContent = userTemplate!.replace('{{input}}', prompt);

        // Append language instruction
        // Logic: Prioritize User Input Language -> Fallback to Selected UI Language
        const targetLangName = language === 'zh' ? 'Simplified Chinese' : language;

        const languageInstruction = `
        IMPORTANT OUTPUT LANGUAGE RULE:
        1. Detect the primary language of the user's input "{{input}}".
        2. If the input is text (not just emojis/numbers) and has a clear language, output the praise in THAT SAME LANGUAGE.
        3. If the input is only emojis, numbers, or ambiguous, output the praise in ${targetLangName}.
        `;

        // Use the URL exactly as provided. Do not append /chat/completions automatically unless you are sure.
        // The user wants full control.
        const fullUrl = apiUrl!;
        console.log("Connecting to AI Provider:", fullUrl);

        // Parse Extra Params
        let extraParams = {};
        if (process.env.AI_EXTRA_PARAMS) {
            try {
                extraParams = JSON.parse(process.env.AI_EXTRA_PARAMS);
            } catch (e) {
                console.error("Failed to parse AI_EXTRA_PARAMS", e);
            }
        }

        const response = await fetch(fullUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`,
            },
            body: JSON.stringify({
                model: model,
                messages: [
                    {
                        role: "system",
                        content: systemPrompt + languageInstruction
                    },
                    {
                        role: "user",
                        content: userContent
                    }
                ],
                temperature: 0.8,
                max_tokens: 100,
                ...extraParams // Merge extra params (e.g. disabling thinking)
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            console.error("AI API Error:", errorText);
            return NextResponse.json({ error: `AI Provider Error: ${response.statusText}` }, { status: response.status });
        }

        const data = await response.json();
        const praise = data.choices?.[0]?.message?.content?.trim();

        if (!praise) {
            return NextResponse.json({ error: 'No praise generated' }, { status: 500 });
        }

        return NextResponse.json({ praise });

    } catch (error) {
        console.error('Error in generate route:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
