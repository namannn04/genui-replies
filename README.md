# genui-replies

A gallery of generative interfaces for a personal assistant. It shows what the assistant can answer with instead of plain text. It is a showcase, not the assistant itself.

Nobody knows which questions people will ask, so the gallery works by **kind of question**. Each kind has one GUI, and any question of that kind fills it with different content.

| Kind of question | GUI |
|---|---|
| How do I get there? | A globe that flies you there |
| Just decide for me | A spin wheel of your options |
| Where does it all go? | Bubbles you can throw and tap |
| What will it be like? | A sky you scrub through the day |
| This one or that one? | A balance that tips with your reasons |
| Show me the trend | A city where each building is a month |
| Put on something for this feeling | A blob that plays the mood |
| What if I keep doing this? | A tree that grows over years |
| What's inside it? | An object you pull apart |
| Can you handle this for me? | Mission control for apps |
| Change something around me | A room where you tap real things |
| What does my day look like? | A 24-hour dial |
| How am I doing? | A mountain, and you on it |
| Catch me up | Cards you toss or keep |
| Where is it now? | A film of it coming to you |
| Make me a… | A poster you can reshuffle |
| I don't feel great | A flower that breathes with you |
| Keep time for me | Water that drains as time passes |

## Run it

Open `index.html`. There is no build step.

## Screenshots

`screenshots/` holds a PNG of every chat box, three per kind. Rebuild them with:

```bash
npm install
npm run shots
```

## Add a kind

Call `gui({...})` in one of the `gui/` files: `cue` spots the question, `qs` holds sample questions with their data, and `draw(root, data)` builds the GUI. Then add its id to `ORDER` and `WALL` in `app.js`.

`cue` is a simple keyword match for this demo. In a real assistant the language model picks the kind and fills in the data.

All content is sample data.
