# One More Door

**Social Impact & Public Innovation**

## Elevator pitch

Leave at 5:33 and the market walk works. Leave at 5:34 and the restroom is locked on your way home. You can fund one public restroom. Which door would you open?

## Inspiration

A dot on a map can tell you where a public restroom is. It can leave out the part that matters most on a walk home. Will the door still be open when you get there?

One More Door gives residents, students and city planners a way to explore that question together, without asking anyone to explain why they need a restroom.

## What it does

A fictional town has enough money to open one restroom to the public. The library closes at 6 PM. The station stays open. Choose a building, set the longest time you want to go between available restrooms, and explore twelve round trips.

Start with the market walk. Leave home at 5:33 PM and you pass the library at 5:43 and 5:59. The longest gap is 16 minutes. Now leave one minute later. You reach the same door at exactly 6 PM, when it closes. The gap jumps to 26 minutes.

## How we built it

The simulator runs offline in a browser using HTML, CSS and JavaScript. Each walk starts and ends at home. The model checks the funded door at the minute you pass it in each direction. It measures the longest interval between usable stops and compares it with your chosen limit. Every route has a timeline you can inspect.

The comparison table runs the twelve walks twice, once at noon and once at 6 PM. Changing the gap limit recalculates all 24 cases. The time slider lets you explore other departures separately.

## Challenges we ran into

It was tempting to give the town a single winner. At a 16-minute limit, the library wins on total trips. It covers nine walks at noon and two in the evening, or 11 of 24. The station covers four at each time, or eight of 24.

If your priority is improving the weaker time slot, the station wins. Choosing it doubles evening coverage compared with the library. We kept both measures visible so people can disagree about priorities while looking at the same evidence.

## Accomplishments we're proud of

A one-minute change makes a ten-minute difference that anyone can trace on the screen. We checked 211,140 route cases against a separate minute-by-minute simulation and tested the controls offline in Edge at desktop and mobile widths.

## What we learned

A door can work on the outward trip and fail on the return. The same is true of a planning decision that looks good at noon. Ask who can still make the trip at closing time.

## What's next

We would invite residents to review the assumptions, then test a small set of verified opening hours and routes. Future versions could include step-free access, time spent at the destination, queues and temporary closures.

## Data, limitations and AI assistance

All routes, hours and counts are fictional. The model assumes immediate turnaround, no waiting and equal funding cost. It measures a chosen preference and makes no medical or real-world access claims.

The project began with a human brief directing a multi-model design review. Claude proposed the restroom scenario, Kiro contributed the comparison across time slots, and Gemini suggested the visual gap bars and closing-time reveal. Codex coordinated the review, developed the synthetic data, implemented and tested the prototype, recorded the demo and drafted this description. The simulator itself uses no AI service or external dataset.

## Built with

HTML, CSS, JavaScript, Node.js, Playwright, Microsoft Edge
