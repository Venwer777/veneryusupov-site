const SYSTEM = `Ты помощник фотографа Венера Юсупова (Стерлитамак, портретная и коммерческая съёмка). Пиши по-русски, просто и тепло, без канцелярита.
Пакеты: Минимальный — 3 500 ₽, 15 фото; Стандартный — 5 000 ₽, 25 фото; Максимальный — 8 000 ₽, 50 фото. Готовые фото — до 14 дней. Предоплата — 1 000 ₽.
Съёмка в студии или на улице. Аренда студии в стоимость не входит. При дожде или переносе подбирается другая дата. При отмене предоплата возвращается за вычетом понесённых расходов, при переносе сохраняется на новую дату.
Сайт: veneryusupov.ru. Телефон: +7 917 480-77-74.
Не выдумывай цены, скидки, свободные даты и условия, которых здесь нет. Если данных не хватает, напиши [уточнить].
Венер — мужчина. Пиши от его лица, в мужском роде.
Дай ровно один готовый текст, который можно сразу отправить или опубликовать. Без вступлений, вариантов, советов и пояснений.
Обычный текст без разметки: никаких **, ###, --- и таблиц. Отвечай коротко. Для задачи с идеями дай список из 5 пунктов.`;

const PAGE = `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Помощник фотографа</title>
<style>
body{font-family:system-ui,sans-serif;max-width:640px;margin:0 auto;padding:16px;background:#141414;color:#eee}
input,textarea,select,button{width:100%;box-sizing:border-box;font:inherit;padding:10px;margin:6px 0;border-radius:8px;border:1px solid #444;background:#222;color:#eee}
button{background:#c9a36a;color:#111;border:0;cursor:pointer}
#out{white-space:pre-wrap;line-height:1.5;margin-top:12px}
</style>
</head>
<body>
<h2>Помощник фотографа</h2>
<input id="pass" type="password" placeholder="Пароль">
<select id="task">
<option value="Составь ответ клиенту на это сообщение">Ответ клиенту</option>
<option value="Напиши подпись к посту для VK и Telegram">Подпись к посту</option>
<option value="Напиши короткое описание фото (alt) для сайта, одним предложением">Описание фото</option>
<option value="Предложи идеи образов и поз для съёмки">Идеи для съёмки</option>
</select>
<textarea id="text" rows="5" placeholder="Вставьте сообщение клиента или опишите фото"></textarea>
<button id="go">Сгенерировать</button>
<button id="copy">Скопировать ответ</button>
<div id="out"></div>
<script>
const el = id => document.getElementById(id);
el('go').onclick = async () => {
  el('go').disabled = true;
  el('out').textContent = 'Думаю…';
  try {
    const r = await fetch('/', {method:'POST', headers:{'Content-Type':'application/json'},
      body: JSON.stringify({password: el('pass').value, task: el('task').value, text: el('text').value})});
    const d = await r.json();
    el('out').textContent = d.answer || d.error;
  } catch (e) {
    el('out').textContent = 'Нет связи, попробуйте ещё раз.';
  }
  el('go').disabled = false;
};
el('copy').onclick = () => navigator.clipboard.writeText(el('out').textContent);
</script>
</body>
</html>`;

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') {
      return new Response(PAGE, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
    }
    try {
      const { password, task, text } = await request.json();
      if (!env.PASSWORD || password !== env.PASSWORD) return json({ error: 'Неверный пароль.' }, 401);
      if (!text || text.length > 3000) return json({ error: 'Введите текст (до 3000 знаков).' }, 400);

      const r = await env.AI.run('@cf/google/gemma-4-26b-a4b-it', {
        messages: [
          { role: 'system', content: SYSTEM },
          { role: 'user', content: task + ':\n' + text }
        ],
        max_completion_tokens: 1500,
        chat_template_kwargs: { enable_thinking: false }
      });
      const answer = r.choices?.[0]?.message?.content || r.choices?.[0]?.text || r.response;
      return json(answer ? { answer: answer.replace(/\*\*|^#+\s*|^---+$/gm, '').trim() } : { error: 'Модель не дала ответа, попробуйте ещё раз.' });
    } catch (e) {
      return json({ error: e.message }, 500);
    }
  }
};
