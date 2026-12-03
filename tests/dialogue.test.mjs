import assert from "node:assert/strict";
import test from "node:test";
import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import { remarkDialogue } from "../src/utils/dialogue.mjs";

const processor = await createMarkdownProcessor({ remarkPlugins: [remarkDialogue] });
const chapter = new URL("../src/content/bolum/test.md", import.meta.url);

test("dialogue alternates within each chain and preserves quotation marks", async () => {
  const { code } = await processor.render(
    '“Bir.”\n\n“İki.”\n\n“Üç.”\n\nAnlatı.\n\n“Yeni.”\n\n“İkinci.”',
    { fileURL: chapter }
  );
  assert.equal(code, '<p class="dialogue">“Bir.”</p>\n<p class="dialogue dialogue-even">“İki.”</p>\n<p class="dialogue">“Üç.”</p>\n<p>Anlatı.</p>\n<p class="dialogue">“Yeni.”</p>\n<p class="dialogue dialogue-even">“İkinci.”</p>');
});

test("narration, multiple quote pairs, blockquotes and italic messages break chains", async () => {
  for (const separator of [
    '“Evet,” dedi.',
    '“Bir,” dedi, “iki.”',
    '> “Alıntı.”',
    '_Burada kal._',
    '---',
  ]) {
    const { code } = await processor.render(`“Önce.”\n\n${separator}\n\n“Sonra.”`, { fileURL: chapter });
    assert.equal((code.match(/class="dialogue"/g) ?? []).length, 2);
    assert.doesNotMatch(code, /dialogue-even/);
  }
});

test("articles and Markdown without a chapter path remain unchanged", async () => {
  for (const fileURL of [undefined, new URL('../src/content/makale/test.md', import.meta.url)]) {
    const { code } = await processor.render('“Bir.”\n\n— İki.', { fileURL });
    assert.doesNotMatch(code, /class=/);
  }
});

test("em dash dialogue shares quote chains and resets after narration", async () => {
  const { code } = await processor.render(
    '— Şaka yapmıyorsun.\n\n— Hayır.\n\n“Güzel.”\n\nAnlatı.\n\n— Yani hırsızlık, dedi Çakmak.',
    { fileURL: chapter }
  );
  assert.equal(code, '<p class="dialogue">— Şaka yapmıyorsun.</p>\n<p class="dialogue dialogue-even">— Hayır.</p>\n<p class="dialogue">“Güzel.”</p>\n<p>Anlatı.</p>\n<p class="dialogue">— Yani hırsızlık, dedi Çakmak.</p>');
});

test("embedded dashes, empty markers and blockquotes are not dialogue", async () => {
  const { code } = await processor.render(
    'Anlatı — devam.\n\n—\n\n—Sözcük\n\n> — Alıntı.',
    { fileURL: chapter }
  );
  assert.doesNotMatch(code, /class="dialogue/);
});

test("inline quotes preserve punctuation, Markdown and narrator text", async () => {
  const { code } = await processor.render(
    '“Evet,” dedi. “Bir **önemli** şey.”\n\nAdı “Sükûnet” idi.\n\n`“kod”` ve “yarım',
    { fileURL: chapter }
  );
  assert.equal(code, '<p><q>“Evet,”</q> dedi. <q>“Bir <strong>önemli</strong> şey.”</q></p>\n<p>Adı <q>“Sükûnet”</q> idi.</p>\n<p><code>“kod”</code> ve “yarım</p>');
  assert.doesNotMatch(code, /class="dialogue/);
});
