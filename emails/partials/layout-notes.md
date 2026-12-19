# Shared Email Layout Notes

These blocks are duplicated in every file under `emails/templates/`. Brevo requires each template to be fully self-contained HTML, do not paste partials separately.

**For non-coders:** use [`../drag-and-drop/README.md`](../drag-and-drop/README.md) instead. The drag-and-drop shell uses `header-block.html` and footer snippets with an editable middle section, no code edits per send.

## Structure

1. **Preheader:** hidden preview text (50 to 100 characters)
2. **Header:** his cursive wordmark, left-aligned, over a white hairline rule
3. **Hero:** headline in condensed capitals, then the intro paragraph
4. **Body blocks:** template-specific content
5. **CTA:** primary button (white background, black text, square corners)
6. **Footer:** social links, motto, copyright
7. **Compliance:** marketing: `{{ unsubscribe }}` + `{{ mirror }}`; transactional: reason line

## Header block

- Wordmark: white `#FFFFFF`, Ephesis with a Georgia fallback. Never restyle or replace it.
- 1px rule: `rgba(255,255,255,0.22)`
- No tagline and no category label above the headline.

## CTA button

```html
<a href="URL" style="display:inline-block;background-color:#FFFFFF;color:#000000;
  font-family:\'Archivo\',Helvetica,Arial,sans-serif;font-size:15px;font-weight:600;
  text-decoration:none;padding:17px 30px;border-radius:0;">
  Button label
</a>
```

## Detail card (surface block)

Used for inquiry summaries, event details, key facts:

- Background `#000000`
- Border `1px solid rgba(255,255,255,0.22)`
- Padding `20px 24px`
- Label: Archivo 14px, bold, sentence case, white at 60%
- Value: Archivo 15px white

## Marketing vs transactional

| Type | Templates | Compliance footer |
|------|-----------|-------------------|
| Marketing | newsletter, event, welcome | `{{ unsubscribe }}` and `{{ mirror }}` required |
| Transactional | contact-reply, speaking, press, partnership | "You received this because..." line only |

## Edit markers

Search for `<!-- EDIT:` in any template to find fields to customize per send.
