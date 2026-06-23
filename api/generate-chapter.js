const DEFAULT_MODEL = "gpt-5.4-mini";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: "OPENAI_API_KEY is not configured",
      fallback: true
    });
  }

  try {
    const payload = buildPayload(req.body || {});
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${apiKey}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error && data.error.message ? data.error.message : "OpenAI request failed",
        fallback: true
      });
    }

    const text = extractText(data);
    const story = parseStoryJson(text);

    return res.status(200).json(story);
  } catch (error) {
    return res.status(500).json({
      error: error.message || "Unexpected generation error",
      fallback: true
    });
  }
}

function buildPayload(body) {
  const model = process.env.OPENAI_STORY_MODEL || DEFAULT_MODEL;
  const chapterCount = Array.isArray(body.previousChapters) ? body.previousChapters.length : 0;
  const nextChapter = Number(body.chapterNumber || chapterCount + 1);

  return {
    model,
    input: [
      {
        role: "system",
        content: [
          {
            type: "input_text",
            text: [
              "Voce escreve historias infantis de dormir para o produto Bedtime.",
              "Escreva em portugues do Brasil, com voz literaria, natural e calorosa.",
              "Nunca fale sobre prompts, modelo, API, minutos, estrutura, UI ou geracao.",
              "Nao explique que vai contar uma historia; apenas conte.",
              "Cada novo capitulo acontece em uma noite seguinte, mas deve trazer novidade real: novo lugar, pequena tensao, descoberta ou transformacao.",
              "O texto deve ser apropriado para criancas e confortavel para pais lerem em voz alta.",
              "Evite sustos, violencia, sarcasmo, moralismo pesado e finais abruptos.",
              "Retorne somente JSON valido com: title string, paragraphs array de strings, summary string."
            ].join(" ")
          }
        ]
      },
      {
        role: "user",
        content: [
          {
            type: "input_text",
            text: JSON.stringify({
              task: nextChapter === 1 ? "Criar primeiro capitulo" : "Continuar como proximo capitulo",
              bookTitle: body.bookTitle || "Novo livro",
              chapterNumber: nextChapter,
              age: body.age,
              theme: body.theme,
              requestedByUser: body.request,
              desiredMinutes: body.minutes,
              previousChapterSummaries: body.previousChapters || [],
              outputRules: {
                title: "Curto, poetico, sem escrever 'Capitulo X:'",
                paragraphs: paragraphCountForAge(body.age),
                paragraphLength: paragraphStyleForAge(body.age),
                continuation: "Se nao for o primeiro capitulo, continue a sensacao e consequencias dos capitulos anteriores sem repetir o mesmo evento."
              }
            })
          }
        ]
      }
    ],
    text: {
      format: {
        type: "json_object"
      }
    }
  };
}

function paragraphCountForAge(age = "") {
  if (age.startsWith("2")) return "6 a 7 paragrafos curtos";
  if (age.startsWith("4")) return "9 a 10 paragrafos";
  if (age.startsWith("6")) return "11 a 13 paragrafos";
  return "14 a 16 paragrafos";
}

function paragraphStyleForAge(age = "") {
  if (age.startsWith("2")) return "frases simples, repeticao suave, imagens claras";
  if (age.startsWith("4")) return "frases acessiveis, cenas concretas, ritmo calmo";
  if (age.startsWith("6")) return "mais dialogo, pequenas escolhas, descoberta gradual";
  return "capitulo leve, mais detalhes sensoriais, pequena virada emocional";
}

function extractText(data) {
  if (typeof data.output_text === "string") return data.output_text;

  const chunks = [];
  for (const item of data.output || []) {
    for (const content of item.content || []) {
      if (content.type === "output_text" && content.text) {
        chunks.push(content.text);
      }
    }
  }
  return chunks.join("\n");
}

function parseStoryJson(text) {
  const parsed = JSON.parse(text);
  if (!parsed || typeof parsed !== "object") {
    throw new Error("Invalid story response");
  }

  const title = String(parsed.title || "Uma nova noite").trim();
  const paragraphs = Array.isArray(parsed.paragraphs)
    ? parsed.paragraphs.map((item) => String(item).trim()).filter(Boolean)
    : [];
  const summary = String(parsed.summary || paragraphs.slice(-2).join(" ")).trim();

  if (!paragraphs.length) {
    throw new Error("Story response did not include paragraphs");
  }

  return { title, paragraphs, summary };
}
