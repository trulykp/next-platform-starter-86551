import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic();

export async function POST(request) {
    try {
        const { url } = await request.json();

        if (!url || !url.startsWith('https://www.netlify.com/changelog/')) {
            return Response.json(
                { error: 'Invalid URL. Must be a Netlify changelog URL.' },
                { status: 400 }
            );
        }

        // Fetch the changelog page
        const pageResponse = await fetch(url, {
            headers: {
                'User-Agent': 'Netlify-Changelog-Copy-Generator/1.0',
            },
        });

        if (!pageResponse.ok) {
            return Response.json(
                { error: `Could not fetch the changelog page (status ${pageResponse.status}).` },
                { status: 400 }
            );
        }

        const html = await pageResponse.text();

        // Extract meaningful text content from the HTML
        const content = extractContent(html);

        if (!content || content.length < 50) {
            return Response.json(
                { error: 'Could not extract enough content from the changelog page.' },
                { status: 400 }
            );
        }

        const prompt = `You are a world-class tech marketing copywriter specializing in developer tools and platforms. You write punchy, engaging social media copy that drives clicks and engagement.

I'm going to give you content from a Netlify changelog post. Generate exactly 3 variations of short-form marketing copy, each variation containing:
1. An X (Twitter) post (must be under 280 characters, punchy, use relevant hashtags sparingly)
2. A LinkedIn post (2-4 short paragraphs, professional but engaging tone, can include a call-to-action)

Rules:
- Focus on the VALUE and BENEFIT to developers, not just features
- Use active voice and strong verbs
- Include the changelog URL at the end of each post: ${url}
- For X: be concise, create urgency or excitement, max 280 chars including the URL
- For LinkedIn: be more detailed, tell a mini-story about the problem this solves, use line breaks for readability
- Each of the 3 variations should have a distinctly different angle/hook
- Do NOT use emojis

Respond in this exact JSON format (no markdown, no code fences, just raw JSON):
{"results":[{"x":"tweet text here","linkedin":"linkedin text here"},{"x":"tweet text here","linkedin":"linkedin text here"},{"x":"tweet text here","linkedin":"linkedin text here"}]}

Here is the changelog content:
${content}`;

        const message = await anthropic.messages.create({
            model: 'claude-haiku-4-5-20251001',
            max_tokens: 2048,
            messages: [{ role: 'user', content: prompt }],
        });

        const responseText = message.content[0].text.trim();

        let parsed;
        try {
            parsed = JSON.parse(responseText);
        } catch {
            // Try to extract JSON from the response if wrapped in markdown
            const jsonMatch = responseText.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                parsed = JSON.parse(jsonMatch[0]);
            } else {
                throw new Error('Could not parse AI response');
            }
        }

        return Response.json(parsed);
    } catch (err) {
        console.error('Generate error:', err);
        return Response.json(
            { error: err.message || 'An unexpected error occurred.' },
            { status: 500 }
        );
    }
}

function extractContent(html) {
    // Remove script and style tags and their content
    let text = html.replace(/<script[\s\S]*?<\/script>/gi, '');
    text = text.replace(/<style[\s\S]*?<\/style>/gi, '');
    text = text.replace(/<nav[\s\S]*?<\/nav>/gi, '');
    text = text.replace(/<footer[\s\S]*?<\/footer>/gi, '');
    text = text.replace(/<header[\s\S]*?<\/header>/gi, '');

    // Extract title from og:title or <title>
    const ogTitle = html.match(/<meta[^>]*property="og:title"[^>]*content="([^"]*)"/) ||
                    html.match(/<meta[^>]*content="([^"]*)"[^>]*property="og:title"/);
    const title = ogTitle ? ogTitle[1] : '';

    // Extract description
    const ogDesc = html.match(/<meta[^>]*property="og:description"[^>]*content="([^"]*)"/) ||
                   html.match(/<meta[^>]*content="([^"]*)"[^>]*property="og:description"/) ||
                   html.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/) ||
                   html.match(/<meta[^>]*content="([^"]*)"[^>]*name="description"/);
    const description = ogDesc ? ogDesc[1] : '';

    // Extract main article/content area text
    const articleMatch = html.match(/<article[\s\S]*?<\/article>/i) ||
                         html.match(/<main[\s\S]*?<\/main>/i);
    let bodyText = '';
    if (articleMatch) {
        bodyText = articleMatch[0];
    } else {
        bodyText = text;
    }

    // Strip all remaining HTML tags
    bodyText = bodyText.replace(/<[^>]+>/g, ' ');

    // Decode common HTML entities
    bodyText = bodyText
        .replace(/&amp;/g, '&')
        .replace(/&lt;/g, '<')
        .replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&nbsp;/g, ' ');

    // Collapse whitespace
    bodyText = bodyText.replace(/\s+/g, ' ').trim();

    // Combine title, description, and body
    const parts = [];
    if (title) parts.push(`Title: ${title}`);
    if (description) parts.push(`Description: ${description}`);
    if (bodyText) parts.push(`Content: ${bodyText}`);

    // Limit to reasonable size for the prompt
    const combined = parts.join('\n\n');
    return combined.slice(0, 8000);
}
