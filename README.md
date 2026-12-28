# Assistant GUI gallery

What a personal assistant can reply with instead of plain text. This is a showcase for a client, not the real assistant: all content is sample data.

Open `index.html`. There is no build step.

## The logic

The assistant works out the **kind** of question, not the exact words, and each kind has its own interface. In this demo a keyword pattern (`cue`) decides. In the real assistant, the AI model would.

| Kind of question | Interface | File |
|---|---|---|
| Bill someone | An invoice that prints, with quantities you can change and a stamp | `gui/paper.js` |
| File my expenses | Receipts on a desk, scanned and added up | `gui/paper.js` |
| Check this before I sign | A contract under a magnifying glass, with lines to fix | `gui/paper.js` |
| Get it signed | A signature line, a pen and a wax seal | `gui/paper.js` |
| Work it out in my sheet | A spreadsheet that fills itself in and sorts | `gui/numbers.js` |
| How is the business doing? | Twelve months of bars in 3D | `gui/numbers.js` |
| Will we finish on time? | A project plan where one delay pushes the rest | `gui/numbers.js` |
| Find a time for all of us | Three cities, three skies, one hour | `gui/numbers.js` |
| What came out of the meeting? | The recording as a ring, with the decisions pinned | `gui/people.js` |
| Help me say it right | A message that rewrites itself from gentle to firm | `gui/people.js` |
| Turn it into a presentation | Slides you flick through and recolour | `gui/people.js` |
| Who is this person? | A business card with notes on the back | `gui/people.js` |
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

## The website

The moving wall at the top uses pictures from `posters/`. The gallery tiles show the live cards. Clicking one opens the player, a phone you can keep chatting in. Every kind has its own link, such as `#inv` or `#globe`. The website's styles are in `site.css`; the cards use `style.css` and `work.css`.

## Add a kind

Call `gui({...})` in a file under `gui/`: `type`, `when`, `h` (card height on a 380 wide stage), `bg`, `ink`, `amb` (page colour behind it), `think`, `hint`, `cue`, `qs` (`[question, sentence, data]`) and `draw(root, data)`. Then add its id to `ORDER`, `ALL`, `SETS` and `COLS` in `app.js`, and save its picture as `posters/<id>.webp`.

## Screenshots

`npm run shots` saves every chat to `screenshots/`. Add ids to redo only some: `node scripts/shots.mjs sky globe`.

Land shapes come from Natural Earth (public domain).
