# Assistant GUI gallery

What a personal assistant can reply with instead of plain text. This is a showcase for a client, not the real assistant: all content is sample data.

Open `index.html`. There is no build step.

## The logic

The assistant works out the **kind** of question, not the exact words, and each kind has its own interface. In this demo a keyword pattern (`cue`) decides. In the real assistant, the AI model would.

| Kind of question | Interface | File |
|---|---|---|
| How do I get there? | A lit Earth with your route | `gui/globe.js` |
| What will the weather do? | A sky you drag through the day | `gui/sky.js` |
| Where is it right now? | A small 3D city that follows the car | `gui/cab.js` |
| Play something that fits my mood | A liquid orb that makes music | `gui/orb.js` |
| You decide for me | A drum that spins and picks | `gui/choose.js` |
| Which one is better for me? | Two lines and the point where they cross | `gui/choose.js` |
| Where did it all go? | Blocks that open up | `gui/choose.js` |
| How have I been doing? | Seven nights that unfold | `gui/body.js` |
| Remind me in a bit | A kitchen timer | `gui/body.js` |
| Make it fit in my day | A day that rearranges itself | `gui/body.js` |
| I’m not feeling great | A shape to breathe with | `gui/body.js` |
| How does it work? | An object that comes apart | `gui/things.js` |
| Do something in my home | A lamp with a cord to pull | `gui/things.js` |
| Find something of mine | A ticket with a stub to tear | `gui/things.js` |
| Catch me up | Cards you throw away | `gui/things.js` |
| Just get it done | Steps that turn into a plan | `gui/things.js` |
| How do I say this? | Syllables you can tap and hear | `gui/things.js` |

## Every reply follows the same order

1. The question appears.
2. A short status says what the assistant is doing.
3. One plain sentence answers the question.
4. The card opens, with one thing to look at and one thing to touch.

## Add a kind

Call `gui({...})` in a file under `gui/`: `type`, `when`, `h` (card height on a 380 wide stage), `bg`, `ink`, `amb` (page colour behind it), `think`, `hint`, `cue`, `qs` (`[question, sentence, data]`) and `draw(root, data)`. Then add its id to `ORDER` and `WALL` in `app.js`.

## Screenshots

`npm run shots` saves every chat to `screenshots/`. Add ids to redo only some: `node scripts/shots.mjs sky globe`.

Land shapes come from Natural Earth (public domain).
