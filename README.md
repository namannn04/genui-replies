# genui-replies

A catalogue of interface replies for a personal assistant. Instead of answering in plain text, the assistant sends back a small working interface: a WhatsApp draft to approve, a slot picker, a slide-to-pay card.

Every entry pairs a situation (what the person says) with the reply, when to use it, and the fields the assistant has to fill.

## Run it

Open `index.html`, or serve the folder:

```bash
npx serve .
```

There is no build step.

## Files

- `index.html`: page structure
- `style.css`: tokens, page layout and reply styles
- `kit.js`: shared parts (buttons, icons, undo, hold to confirm)
- `replies/*.js`: the replies, one file per group
- `app.js`: assistant demo, filters and catalogue

All names, amounts and messages are sample data. Nothing is really sent.
