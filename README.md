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
| How long do I cook it? | A cut egg whose yolk sets as you slide the minutes | `gui/solid1.js` |
| How much do I need to make? | A 3D cake that grows a tier for more guests | `gui/solid1.js` |
| Show me the next move | A 3D cube that solves itself, move by move | `gui/solid1.js` |
| What is it worth today? | 3D gold bars that stack up by the gram | `gui/solid1.js` |
| Is this safe enough? | A 3D safe that swings open for weak passwords | `gui/solid1.js` |
| Am I doing it right? | A 3D tooth you scrub clean | `gui/solid2.js` |
| Is this normal? | A 3D heart that jogs with your pulse | `gui/solid2.js` |
| Can I have another one? | A mug with a window, and someone floating on your caffeine | `gui/solid2.js` |
| What’s the best move? | A 3D chess board that plays the winning move | `gui/solid2.js` |
| Where do I get it from? | A 3D helix that shuffles two parents | `gui/solid2.js` |
| Which colour should I pick? | A 3D bedroom and a roller | `gui/solid2.js` |
| How long will the money last? | A 3D runway as long as your money lasts | `gui/solid2.js` |
| Will it snow there? | A snow globe you can shake | `gui/solid2.js` |
| Is it ready yet? | A 3D mango that ripens by the day | `gui/solid3.js` |
| What are the chances? | Two 3D dice and a tally of every roll | `gui/solid3.js` |
| How do I put it together? | A 3D bookshelf that builds itself in six steps | `gui/solid3.js` |
| Make some music for me | A 3D pad grid that plays a beat | `gui/solid3.js` |
| What are we running out of? | A 3D warehouse with the empty spots marked | `gui/solid3.js` |
| Where should I sit? | A 3D plane cabin, and someone who tries the seat | `gui/solid3.js` |
| What if that really happened? | A black hole that bends light, and stretches you | `gui/waves.js` |
| When is it safe to go in? | A beach from above, with a real tide | `gui/waves.js` |
| Can I go outside today? | Smoke over Delhi you can wave away | `gui/waves.js` |
| Give me five quiet minutes | A pond with koi and ripples | `gui/waves.js` |
| Why does it run out so fast? | A phone full of liquid, and the apps drinking it | `gui/waves.js` |
| Do I need to get this checked? | An eye chart and glasses you move over it | `gui/waves.js` |
| Did I break something? | An X-ray plate you slide over a hand | `gui/waves.js` |
| How far down does it go? | A submarine ride to the bottom of the ocean | `gui/waves.js` |
| Why is it weak in that room? | A floor plan lit by the signal, with a router you drag | `gui/waves.js` |
| How loud is too loud? | Sand on a plate that dances to the sound | `gui/waves.js` |
| How strong was that? | A 3D city on shaking ground | `gui/waves.js` |
| Why is there no space left? | A phone stuffed with tumbling apps and videos | `gui/toys.js` |
| How long have I got? | An hourglass with real sand | `gui/toys.js` |
| Will this suit me? | Hair that swings, and falls when it’s cut | `gui/toys.js` |
| Is the weather right for it? | A kite on a string, in the wind you set | `gui/toys.js` |
| Where are we losing people? | Marbles, three funnels and the leaks between them | `gui/toys.js` |
| What does everyone want? | Three jars filling with faces | `gui/toys.js` |
| How do I make this shot? | A carrom board you can play | `gui/toys.js` |
| When is their big day? | A balloon for each day, all poppable | `gui/toys.js` |
| Am I covered for this? | An umbrella, and what bounces off it | `gui/toys.js` |
| Clean this up for me | A vacuum that eats newsletters and leaves people | `gui/toys2.js` |
| What should I wear? | A kurta of real cloth on a hanger | `gui/toys2.js` |
| Show me how, slowly | A tie that ties itself as you slide | `gui/toys2.js` |
| Can I trust this? | A torch that lights up the warning signs | `gui/toys2.js` |
| What will it be worth later? | A ₹100 note that shrinks, and a plate of samosas | `gui/toys2.js` |
| Who would win? | Five lanes, from a cheetah to a tortoise | `gui/toys2.js` |
| Which line do I take? | A metro map that draws your route | `gui/toys2.js` |
| How much should I ask for? | A stall, a price and the queue that reacts | `gui/toys2.js` |
| Say sorry to our customers | A robot mopping up what went wrong | `gui/mail.js` |
| Write our newsletter | A paper round past your door | `gui/mail.js` |
| Ask them to bring a friend | A very good high five | `gui/mail.js` |
| Send the results to investors | Four columns, as tall as the numbers | `gui/letters.js` |
| Follow up on a proposal | A table, and the chair kept for them | `gui/letters.js` |
| Remind them it’s about to end | A ring that closes as the days run out | `gui/letters.js` |
| Tell them about a new sign-in | A padlock that answers yes or no | `gui/letters.js` |
| Send round what we decided | Three stones, one for each decision | `gui/letters.js` |
| Offer them the job | A badge with their name already on it | `gui/letters.js` |
| Invite them to our webinar | A studio microphone that comes on air | `gui/letters.js` |
| Tell users what’s new | A board where the new piece drops in | `gui/letters.js` |
| Show them how it worked for others | A cable that untangles until the light comes on | `gui/letters.js` |
| Confirm that they’ve paid | A coin that lands and settles | `gui/letters.js` |
| Look back on the year together | A year in layers of paper | `gui/letters.js` |
| Introduce two people | An arch and its keystone | `gui/letters.js` |
| Tell them the price is going up | A balance with the price on one side | `gui/letters2.js` |
| Warn them about planned downtime | A clock with the two hours painted on it | `gui/letters2.js` |
| Tell them it’s fixed | A switch that goes from red to green | `gui/letters2.js` |
| Remind them what they left behind | A packed bag, waiting | `gui/letters2.js` |
| Let a few people in first | A numbered key on a cushion | `gui/letters2.js` |
| Say what the extra work costs | A tower, and the block they want to add | `gui/letters2.js` |
| Start the project off | A compass whose needle settles | `gui/letters2.js` |
| Tell everyone we’ve moved | A front door with the light on inside | `gui/letters2.js` |
| Ask for the missing papers | A box of folders with two gaps | `gui/letters2.js` |
| Thank someone properly | A gold cup | `gui/letters2.js` |
| Say no to a candidate, kindly | A book with their page marked | `gui/letters2.js` |
| Hand your work to someone | A cradle that passes the swing along | `gui/letters2.js` |

## Every reply follows the same order

1. The question appears.
2. A short status says what the assistant is doing.
3. One plain sentence answers the question.
4. The card opens, with one thing to look at and one thing to touch.

## The website

The moving wall at the top picks 60 cards from `posters/` by itself. The dock at the bottom moves between nine groups in two sets. The first set is what the assistant does: Answers, Actions, Emails. The second is where it helps: Work, Money, Health, Home, Travel, Free time. Each group has named parts, and the buttons above the tiles filter by part. They are set in `WORLDS` in `app.js`, and each group has a link, such as `#emails`. Clicking a tile opens the player, a phone you can keep chatting in. Every kind has its own link too, such as `#unpaid` or `#globe`. The website's styles are in `site.css`; the cards use `style.css`, `work.css`, `new.css`, `more.css` and `kit.css`.

## Email pictures

`gui/letters.js` and `gui/letters2.js` have 24 emails for work. Each comes from its own company, with its own type and layout, and a 3D picture that carries the message. Headlines and numbers are real text, so they still read when an email app hides pictures. `node scripts/letters.mjs` saves every picture in `emails/` as a looping GIF and as a JPG still, 704 x 464. Use the still for Outlook, which often shows only the first frame.

`gui/mail.js` has twelve warmer ones, drawn in 2D. `node scripts/gifs.mjs` saves those as GIFs, 704 x 428. Both scripts take names to redo only some, and need Python with Pillow. Every GIF starts on a frame that works by itself.

## Add a kind

`gui/solid.js` draws real 3D: describe the shapes and colours in GLSL, and it adds the light, shadows, gloss and camera. On a slow machine it draws fewer 3D frames so the page stays smooth.

Call `gui({...})` in a file under `gui/`: `type`, `when`, `h` (card height on a 380 wide stage), `bg`, `ink`, `amb` (page colour behind it), `think`, `hint`, `cue`, `qs` (`[question, sentence, data]`) and `draw(root, data)`. `gui/kit.js` has shared helpers for characters, shapes, sliders and buttons. Then add its id to `ORDER` and to a part in `WORLDS` in `app.js`, its file to `index.html`, a waiting time to `WAIT` in `scripts/shots.mjs`, and save its picture as `posters/<id>.webp`.

## Checks

`node scripts/check.mjs route` asks every sample question in other words and makes sure the right reply opens. The same script can press every control (`touch`), test reduced motion (`calm`), measure speed at several window sizes (`size`) and take pictures (`look`). Add `URL=https://...` to check a live site.

## Screenshots

`npm run shots` uses your real graphics chip through headless Chrome (`GPU=0` for the software one). It saves every chat to `screenshots/`. Add ids to redo only some: `node scripts/shots.mjs sky globe`.

Land shapes come from Natural Earth (public domain).
