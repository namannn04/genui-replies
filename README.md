# Assistant GUI gallery

What a personal assistant can reply with instead of plain text. This is a showcase for a client, not the real assistant: all content is sample data.

Open `index.html`. There is no build step.

## The logic

The assistant works out the **kind** of question, not the exact words, and each kind has its own interface. In this demo a keyword pattern (`cue`) decides. In the real assistant, the AI model would.

| Kind of question | Interface | File |
|---|---|---|
| Am I drinking enough? | A tank you fill, with a duck on it | `gui/well.js` |
| How was my run? | Your route over a small landscape you can turn | `gui/well.js` |
| Did I take my tablets? | A pill box with lids that open | `gui/well.js` |
| My body feels stiff | A friend (and a cat) who stretches with you | `gui/well.js` |
| What can I cook? | A fridge you throw into a pan | `gui/home.js` |
| Why is it so expensive? | A house where you switch things off and the bill drops | `gui/home.js` |
| How do I look after this? | A washing machine, a sweater that shrinks, a cat that wears it | `gui/home.js` |
| Will it fit? | A room where you drag the sofa around | `gui/home.js` |
| Where’s my order? | A truck with a happy parcel on the back | `gui/home.js` |
| Teach me to play this | A guitar you can strum, with sound | `gui/fun.js` |
| What am I looking at? | The winter sky, with real star positions | `gui/fun.js` |
| Show me how to make it | A paper plane, fold by fold, that then flies | `gui/fun.js` |
| Make a card for them | A pop-up card that stands up as it opens | `gui/fun.js` |
| Who owes what? | A pizza cut into everyone’s share | `gui/fun.js` |
| Help me pick for someone else | A gift box with three ideas inside | `gui/fun.js` |
| How big is it, really? | A skyline that zooms out from you to the Burj Khalifa | `gui/know.js` |
| What if I change the numbers? | Stacks of coins and two sliders | `gui/know.js` |
| What happened, in order? | A flight through the years | `gui/know.js` |
| When this happens, do that | Dominoes that set each other off | `gui/act.js` |
| Do this again and again | A music box with a pin for every day | `gui/act.js` |
| Remind me when I’m there | A small town and a circle around your home | `gui/act.js` |
| Do it to all of them | Hundreds of envelopes that sort themselves | `gui/act.js` |
| Plan it, but ask me first | A sentence with words to change, and a table that sets itself | `gui/back.js` |
| I know it when I see it | A logo you steer between calm, playful, light and bold | `gui/back.js` |
| Are you sure about this? | Hold to delete, and watch it turn to dust | `gui/back.js` |
| Write to our dream clients (ABM) | One mail, a building for each company | `gui/mail.js` |
| This user hasn’t paid | A shop sign that loses its letters | `gui/mail.js` |
| Welcome a new user (onboarding) | A balloon that takes off after three steps | `gui/mail.js` |
| They’re interested, but not ready (nurture) | A plant watered by letters | `gui/mail.js` |
| Get free users to upgrade (PLG) | A fish that outgrows its bowl | `gui/mail.js` |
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
| What will this loan cost me? | A loan is a ball and chain: more years, a longer chain and a lighter ball | `gui/money.js` |
| How much tax will I pay? | Income pours from tank to tank, and each tank keeps a bigger share for tax | `gui/money.js` |
| What am I still paying for? | Taps that drip money | `gui/money.js` |
| How are my investments doing? | The chart is a rollercoaster | `gui/money.js` |
| How much is that in rupees? | A machine that eats one currency and prints the other | `gui/money.js` |
| How close am I to my goal? | The pig gets rounder as you save | `gui/money.js` |
| Is this a good time to buy? | Price limbo: can it get under your bar? | `gui/money.js` |
| Which one should I buy? | Tug of war between two phones | `gui/money.js` |
| Make my shopping list | The trolley that packs itself | `gui/money.js` |
| Is my train on time? | A train you can follow from station to station | `gui/travel.js` |
| What should I pack? | A suitcase that packs itself | `gui/travel.js` |
| How far can I still go? | The road runs out where the fuel does | `gui/travel.js` |
| Where did I leave it? | The dark basement, and the one car that blinks back | `gui/travel.js` |
| When is it cheapest to go? | Cheap days fly low | `gui/travel.js` |
| What papers do I need? | Papers for the passport office | `gui/travel.js` |
| Test me on this | Every right answer lifts the rocket | `gui/learn.js` |
| How do I get through all this? | A staircase made of books, one step a day | `gui/learn.js` |
| Explain it to a child | A chocolate bar explains fractions better than a book | `gui/learn.js` |
| Why does that happen? | Drag the moon and see it from the ground | `gui/learn.js` |
| Fix my writing | Wobbly words are the wrong ones | `gui/learn.js` |
| Let me practise talking | Practise in a café before you go to one | `gui/learn.js` |
| Solve this with me | Keep both sides level | `gui/learn.js` |
| When is the next feed? | A crib with a lullaby and a feed | `gui/family.js` |
| Tell us a story | A bedtime story with words you can change | `gui/family.js` |
| How is my pet doing? | A dog and what it needs today | `gui/family.js` |
| What’s wrong with my plant? | A plant that perks up with water | `gui/family.js` |
| What needs doing at home? | Everyone’s jobs at home, ticked off together | `gui/family.js` |
| Help me fix this | A dripping pipe and a spanner to turn | `gui/family.js` |
| Where does this go? | Three bins with faces and one thing to throw | `gui/family.js` |
| When is the festival? | Diyas around a rangoli, lit one by one | `gui/family.js` |
| How healthy is this meal? | A steel thali where every bowl you skip changes the count | `gui/fit.js` |
| What does my report say? | Four test tubes with faces and a band that means healthy | `gui/fit.js` |
| What do I do right now? | A hand under cool running water and a 20-minute clock that waits for you | `gui/fit.js` |
| Am I keeping it up? | A campfire that needs today’s log | `gui/fit.js` |
| How much should I lift? | A bar that bends with every plate | `gui/fit.js` |
| Leave me alone for a while | A glass dome that notifications bounce off | `gui/busy.js` |
| Call them for me | Two tins and a string you can pluck | `gui/busy.js` |
| Wait in line for me | A robot that queues at the bank for you | `gui/busy.js` |
| Wake me up | A sun you drag up, and a rooster | `gui/busy.js` |
| Who fits this job? | A stage where the lights find who fits | `gui/busy.js` |
| Is something broken? | A server on fire and a foam extinguisher | `gui/busy.js` |
| Why isn’t my code working? | A real bug walking through the code | `gui/busy.js` |
| Plan what we post | Photos on a drying line, one for each day | `gui/busy.js` |
| What should we watch? | A projector, four moods, four little films | `gui/play.js` |
| What’s the score? | The last over, ball by ball, in a full stadium | `gui/play.js` |
| Fix this photo | A bad photo you brush over until it’s saved | `gui/play.js` |
| Invite people to my event | A hall that fills up as people say yes | `gui/mail.js` |
| Bring back someone who left | A dog waiting at the door | `gui/mail.js` |
| Ask people what they think | One face that changes with the stars | `gui/mail.js` |
| Announce something new | A rocket, from under a cloth to lift-off | `gui/mail.js` |

## Every reply follows the same order

1. The question appears.
2. A short status says what the assistant is doing.
3. One plain sentence answers the question.
4. The card opens, with one thing to look at and one thing to touch.

## The website

The moving wall at the top picks 60 cards from `posters/` by itself. The dock at the bottom moves between nine groups in two sets. The first set is what the assistant does: Answers, Actions, Emails. The second is where it helps: Work, Money, Health, Home, Travel, Free time. Each group has named parts, and the buttons above the tiles filter by part. They are set in `WORLDS` in `app.js`, and each group has a link, such as `#emails`. Clicking a tile opens the player, a phone you can keep chatting in. Every kind has its own link too, such as `#unpaid` or `#globe`. The website's styles are in `site.css`; the cards use `style.css`, `work.css`, `new.css`, `more.css` and `kit.css`.

## Email illustrations

`emails/` has the nine illustrations as looping GIFs, 704 x 428. `node scripts/gifs.mjs` makes them again (add names to redo only some) from `ART` in `gui/mail.js` (needs Python with Pillow). Some mail apps only show the first frame, so each GIF starts on a frame that works as a still.

## Add a kind

Call `gui({...})` in a file under `gui/`: `type`, `when`, `h` (card height on a 380 wide stage), `bg`, `ink`, `amb` (page colour behind it), `think`, `hint`, `cue`, `qs` (`[question, sentence, data]`) and `draw(root, data)`. `gui/kit.js` has shared helpers for characters, shapes, sliders and buttons. Then add its id to `ORDER` and to a part in `WORLDS` in `app.js`, its file to `index.html`, a waiting time to `WAIT` in `scripts/shots.mjs`, and save its picture as `posters/<id>.webp`.

## Screenshots

`npm run shots` saves every chat to `screenshots/`. Add ids to redo only some: `node scripts/shots.mjs sky globe`.

Land shapes come from Natural Earth (public domain).
