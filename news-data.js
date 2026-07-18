// Maintained by Henry (research) / Dean (orchestrator). Loaded via
// <script src="news-data.js"> rather than fetch() so the page works when
// opened directly (file://) with no local server required.
//
// SCHEMA — keep hand-edits within this shape. The page validates this file
// on load and will show a visible warning banner (rather than silently
// breaking or showing garbage) if something doesn't match.
//
// The page has two tabs, Daily and Weekly, each backed by its own
// persistent, append-only archive below (`days` and `weeks`) — both grow
// over time and are never overwritten in place. A single shared filter bar
// (Year/Month/Category/Search) applies across both tabs at once.
//
// To add a new day: append a new entry to `days` (any order — the page
// sorts newest-first by "date"). Each day gets Year/Month filter chips
// automatically (shared with `weeks`' chips — same registry); nothing else
// needs updating. Whichever day's "date" matches today (compared in Pacific
// time) automatically gets a "Today" badge — no separate field to maintain
// for that.
//
// To add a new week: append a new entry to `weeks` (any order — the page
// sorts newest-first by year/month/compiledAt). Each week gets its own
// Year/Month filter chips automatically; nothing else needs updating.
//
// To add a new category: append it to the top-level `categories` list below
// (order there is the order the filter chips render in) and use the same
// string in a story's `category` field. A story using a category not yet in
// the list still works — the page auto-adds it to the filter so it's never
// unfilterable — but adding it here first keeps the ordering intentional.
//
// MIGRATION NOTE (v0.2.0) — the old top-level `topToday` field (a single
// "as of today" snapshot, re-written in place each day and never archived)
// has been retired in favor of `days[]`: a real, append-only archive of
// daily snapshots, mirroring how `weeks[]` already works. There's no
// separate "latest day" field to maintain going forward — the Daily tab's
// own archive already surfaces the most recent day first (current month
// group starts open, newest day first within it), and that day
// automatically gets the same "Today" badge `topToday` used to render (see
// the `date` field below). Just append to `days[]` each day.
//
// GROWTH PLAN — the page groups both `weeks` and `days` into collapsible
// per-month sections in the archive UI, so the page itself scales to many
// months of data without a code change — `days` especially, since daily
// entries accumulate much faster than weekly ones (~30/month vs ~4/month).
// This file, however, is a single hand-edited JS literal that only ever
// grows (per the "keep everything forever" retention decision — no
// pruning). When this file exceeds roughly a year of weeks (~50 entries) or
// a few months of days (~90 entries), consider splitting it by year, e.g.
// news-data-2026.js, news-data-2027.js, etc., each loaded via its own
// <script src="..."> tag in index.html before the inline script, with each
// file appending its weeks/days into shared arrays (or index.html merging
// window.__NEWS_DIGEST__ objects from multiple globals) rather than one
// ever-growing file. Not implemented yet — there's only a handful of
// days/weeks of real data as of this writing, so building the splitting
// mechanism now would be solving a problem that doesn't exist yet. Revisit
// once the file actually gets unwieldy.
//
// @typedef {Object} NewsDigestFile
// @property {string}   lastUpdated  ISO 8601 timestamp — bump this whenever you edit the file.
// @property {string[]} categories   Canonical category list, in filter-chip display order.
// @property {Day[]}    days         One entry per day's snapshot. Any order. Powers the Daily tab.
// @property {Week[]}   weeks        One entry per week's digest. Any order. Powers the Weekly tab.
//
// @typedef {Object} Day
// @property {string}  dayLabel    Human-readable date, e.g. "July 13, 2026".
// @property {string}  date        Machine-sortable ISO date "YYYY-MM-DD", e.g. "2026-07-13" — must
//                                  match the actual calendar date; the page compares it (in Pacific
//                                  time) against "today" to decide which day gets the Today badge.
// @property {number}  year        Four-digit year, e.g. 2026. Drives the (shared) Year filter.
// @property {number}  month       1-12 (1 = January). Drives the (shared) Month filter.
// @property {string}  compiledAt  ISO 8601 timestamp — when this day's snapshot was put together.
// @property {Story[]} stories     Up to ~5 stories, most significant first.
//
// @typedef {Object} Week
// @property {string}  weekLabel   Human-readable week range, e.g. "July 6-13, 2026".
// @property {number}  year        Four-digit year, e.g. 2026. Drives the Year filter.
// @property {number}  month       1-12 (1 = January). Drives the Month filter.
// @property {string}  compiledAt  ISO 8601 timestamp — when this week's digest was put together.
// @property {Story[]} stories     Ranked list for the week, most significant first.
//
// @typedef {Object} Story
// @property {number} id         Required. A single global sequential integer id, unique across
//                                every story in `days[]` and `weeks[]` combined (one shared
//                                counter, not per-array/per-day/per-week). Assigned once when a
//                                story is first added and never reused or renumbered later, even
//                                if an older story is edited or removed. When the same real-world
//                                story appears twice — once in a Day snapshot and again in that
//                                day's later Week rollup (e.g. an obituary that runs in both the
//                                daily digest and the week-end summary) — reuse the SAME id for
//                                both copies rather than assigning a new one; they represent one
//                                story, not two. Shown in the collapsed summary line (a small
//                                muted "#N" token) so it's visible before a story is expanded, and
//                                also usable as an exact-match search term (a purely numeric search
//                                query matches a story's id exactly, e.g. "9" finds only id 9, not
//                                19 or 9-something). Highest id assigned so far: 18 — the next new
//                                story (whether appended to `days` or `weeks`) should be 19, unless
//                                it's a duplicate of an existing story per the convention above.
// @property {string} headline   Short headline.
// @property {string} category   One of the top-level `categories` values (see note above).
// @property {string} date       When it happened, e.g. "July 12, 2026".
// @property {string} summary    1-3 sentence summary of the story.
// @property {Source[]} sources  Where it was reported.
//
// @typedef {Object} Source
// @property {string} title  Outlet/article title.
// @property {string} url    Link to the source.
window.__NEWS_DIGEST__ = {
  lastUpdated: "2026-07-17T09:00:00-07:00",
  categories: ["Congress", "White House", "National Guard", "Army", "Elections", "Foreign Policy"],
  days: [
    {
      dayLabel: "July 17, 2026",
      date: "2026-07-17",
      year: 2026,
      month: 7,
      compiledAt: "2026-07-17T09:00:00-07:00",
      stories: [
        {
          id: 14,
          headline: "U.S. expands strikes on Iran, hits bridges near Bandar Abbas; Iran retaliates against Gulf allies",
          category: "Foreign Policy",
          date: "July 17, 2026",
          summary: "U.S. airstrikes hit bridges and a maritime control tower in Iran's Hormozgan province overnight, part of an expanding campaign to pressure Tehran over its chokehold on the Strait of Hormuz; Iranian officials say the strikes killed at least seven people. Iran's Revolutionary Guard retaliated Friday with missile and drone attacks on Kuwait, Bahrain and Oman.",
          sources: [
            { title: "U.S. strikes bridges in Iran; Tehran targets U.S. bases in the Gulf | NPR", url: "https://www.npr.org/2026/07/17/g-s1-134158/us-iran-war-updates" },
            { title: "U.S. strikes bridges around key port in Iran, expanding campaign in battle over Hormuz | NBC News", url: "https://www.nbcnews.com/world/iran/us-strikes-bridges-iran-port-hormuz-bandar-abbas-syria-rcna587959" }
          ]
        },
        {
          id: 15,
          headline: "Trump revives 2020 election-fraud claims in primetime speech; DHS threatens state officials",
          category: "Elections",
          date: "July 16, 2026",
          summary: "In a primetime address, Trump resurrected debunked 2020 election-fraud claims and pushed Congress to pass the SAVE America Act, citing unverified claims of foreign interference and non-citizen voting. Hours later, DHS Secretary Markwayne Mullin threatened election officials in all 50 states with fines and possible prison time if they don't submit voter rolls to a federal database for citizenship checks.",
          sources: [
            { title: "Trump DHS using unverified figures to attack election officials on non-citizen voting | CNN", url: "https://www.cnn.com/2026/07/17/politics/election-officials-voting-mullin-save" },
            { title: "DHS Secretary Mullin threatens to prosecute election chiefs who refuse voter roll demands | Democracy Docket", url: "https://www.democracydocket.com/news-alerts/homeland-security-mullin-threaten-state-election-officials-voter-registration-save/" }
          ]
        },
        {
          id: 16,
          headline: "House Budget Committee advances $95B GOP reconciliation package with $60B for Pentagon",
          category: "Congress",
          date: "July 16, 2026",
          summary: "The House Budget Committee voted 20-14 along party lines to advance a 'Reconciliation 3.0' budget blueprint totaling $95 billion, including up to $60 billion for the Armed Services Committee tied to Iran-war costs, $13 billion for intelligence, and $12 billion in farm aid. The package adds no offsets to the deficit and still needs full House and Senate passage.",
          sources: [
            { title: "US House panel approves $95B GOP-only budget blueprint | Kansas Press Association", url: "https://kspress.com/news/2026/07/16/us-house-panel-approves-95b-gop-only-budget-blueprint" },
            { title: "House GOP's $95 billion budget reconciliation proposal hits Senate buzzsaw | The Hill", url: "https://thehill.com/homenews/senate/5972968-house-gop-plans-95b-package/" }
          ]
        },
        {
          id: 17,
          headline: "Trump's DNI pick Jay Clayton won't say Biden won the 2020 election at confirmation hearing",
          category: "Congress",
          date: "July 15, 2026",
          summary: "At his Senate Intelligence Committee confirmation hearing, Trump's nominee for Director of National Intelligence, Jay Clayton, repeatedly declined to directly affirm that Biden won the 2020 election, saying only \"I am not an election denier. Joe Biden was certified.\" Sen. Jon Ossoff (D-Ga.) called the answer \"disqualifying\"; the committee is expected to vote on the nomination next week.",
          sources: [
            { title: "Trump's pick to head national intelligence, Jay Clayton, won't tell senators Biden won the 2020 election | CNBC", url: "https://www.cnbc.com/2026/07/15/trump-dni-jay-clayton-senate-2020-election.html" },
            { title: "Democrats question Jay Clayton on Trump's election claims during DNI hearing | The Hill", url: "https://thehill.com/homenews/senate/5969950-jay-clayton-dni-confirmation-hearing/" }
          ]
        },
        {
          id: 18,
          headline: "Trump defends ICE agents after enforcement operations leave three men dead in a week",
          category: "White House",
          date: "July 15, 2026",
          summary: "Trump publicly defended ICE agents after a surge in enforcement activity led to three deaths within about a week, including fatal shootings of Lorenzo Salgado Araujo in Houston and Johan Sebastián Durán Guerrero in Biddeford, Maine — neither of whom was the target of the operations — plus a Florida man struck and killed by a truck while fleeing agents. None of the agents involved in the shootings were wearing body cameras.",
          sources: [
            { title: "ICE shootings in Biddeford, Maine, and Houston spark outcry | CNN", url: "https://www.cnn.com/2026/07/14/us/live-news/ice-shootings-maine-houston" },
            { title: "Trump defends ICE agents after enforcement surge led to three deaths", url: "https://thedailyrecord.com/2026/07/15/trump-defends-ice-traffic-stops-after-deaths/" }
          ]
        }
      ]
    },
    {
      dayLabel: "July 13, 2026",
      date: "2026-07-13",
      year: 2026,
      month: 7,
      compiledAt: "2026-07-13T09:00:00-07:00",
      stories: [
        {
          id: 12,
          headline: "Sen. Lindsey Graham (R-SC) dies at 71",
          category: "Congress",
          date: "July 12, 2026",
          summary: "Graham died Saturday after a brief and sudden illness. He was one of the few Republicans who bridged Trump's “America First” foreign policy instincts with the traditional Washington national-security consensus — his death removes a key swing voice on defense and foreign aid issues in the Senate.",
          sources: [
            { title: "Headlines for July 06, 2026 | Democracy Now!", url: "https://www.democracynow.org/2026/7/6/headlines" }
          ]
        },
        {
          id: 10,
          headline: "DOJ subpoenas four NYT journalists over Air Force One reporting",
          category: "White House",
          date: "July 11, 2026",
          summary: "Federal agents delivered subpoenas at reporters' homes, compelling grand jury testimony in Manhattan over stories detailing Secret Service security concerns about the Qatari-donated Air Force One. The Times called it an attempt to intimidate journalists; press-freedom advocates have raised alarms.",
          sources: [
            { title: "Justice Department subpoenas New York Times reporters over Air Force One reporting | NPR", url: "https://www.npr.org/2026/07/11/g-s1-133160/justice-department-subpoenas-new-york-times-reporters-over-air-force-one-reporting" },
            { title: "Trump administration subpoenas New York Times journalists over Air Force One story | CNBC", url: "https://www.cnbc.com/2026/07/11/new-york-times-reporters-issued-subpoenas-over-air-force-one-reporting.html" }
          ]
        },
        {
          id: 13,
          headline: "Trump won't veto bipartisan housing bill, drops voter-ID demand for it",
          category: "Congress",
          date: "July 13, 2026",
          summary: "The White House said Trump will let the bipartisan housing bill become law without his signature, backing off an earlier threat to withhold approval until Congress passed his voter ID overhaul. The voter-ID standoff had already stalled other legislation, including a must-pass defense policy bill.",
          sources: [
            { title: "Live updates: Trump says he won't sign bipartisan housing bill but stops short of veto threat | NBC News", url: "https://www.nbcnews.com/politics/trump-administration/live-blog/trump-2026-election-congress-housing-iran-ice-doj-live-updates-rcna358291" }
          ]
        },
        {
          id: 4,
          headline: "Trump loses appeals court bid to delay paying E. Jean Carroll $5M",
          category: "White House",
          date: "July 8, 2026",
          summary: "A New York federal appeals court rejected Trump's request to block release of the $5 million-plus-interest judgment stemming from the jury verdict that found him civilly liable for sexually abusing and defaming Carroll. A separate $83.3 million defamation judgment from a related case remains under appeal.",
          sources: [
            { title: "Trump loses appeals court bid to delay paying E. Jean Carroll $5M in damages | CNBC", url: "https://www.cnbc.com/2026/07/08/trump-e-jean-carroll-supreme-court-sex-abuse.html" }
          ]
        },
        {
          id: 11,
          headline: "National Guard deployment in D.C. starts to unravel",
          category: "National Guard",
          date: "July 11, 2026",
          summary: "Minnesota Gov. Tim Walz pulled his state's National Guard troops out of Washington early, as pushback grows among Democratic governors against Trump's ongoing Guard deployment in the capital.",
          sources: [
            { title: "Headlines for July 06, 2026 | Democracy Now!", url: "https://www.democracynow.org/2026/7/6/headlines" }
          ]
        }
      ]
    }
  ],
  weeks: [
    {
      weekLabel: "July 6–13, 2026",
      year: 2026,
      month: 7,
      compiledAt: "2026-07-13T09:00:00-07:00",
      stories: [
        {
          id: 12,
          headline: "Sen. Lindsey Graham (R-SC) dies at 71",
          category: "Congress",
          date: "July 12, 2026",
          summary: "Graham died Saturday after a brief and sudden illness. He was one of the few Republicans who bridged Trump's “America First” foreign policy instincts with the traditional Washington national-security consensus — his death removes a key swing voice on defense and foreign aid issues in the Senate.",
          sources: [
            { title: "Headlines for July 06, 2026 | Democracy Now!", url: "https://www.democracynow.org/2026/7/6/headlines" }
          ]
        },
        {
          id: 7,
          headline: "Trump refuses to sign bill without his voter ID legislation attached",
          category: "White House",
          date: "July 10, 2026",
          summary: "The president is holding a broader bill hostage, insisting Congress pass his sweeping national voter ID proposal first — setting up a standoff heading into the fall session.",
          sources: [
            { title: "Politics : NPR", url: "https://www.npr.org/sections/politics/" },
            { title: "Punchbowl News", url: "https://punchbowl.news/" }
          ]
        },
        {
          id: 6,
          headline: "Trump purges the Election Assistance Commission",
          category: "White House",
          date: "July 9, 2026",
          summary: "The administration removed the remaining members of the U.S. Election Assistance Commission just months ahead of the midterms — a move Democrats and voting-rights groups call an attempt to undermine election administration oversight.",
          sources: [
            { title: "Punchbowl News", url: "https://punchbowl.news/" }
          ]
        },
        {
          id: 8,
          headline: "Maine Senate race thrown into chaos",
          category: "Elections",
          date: "July 10, 2026",
          summary: "Democratic nominee Graham Platner withdrew from the race following rape allegations he denies, saying “people are desperate for change.” Maine Democrats now have until July 27 to pick a replacement in a race that could decide Senate control.",
          sources: [
            { title: "Headlines for July 06, 2026 | Democracy Now!", url: "https://www.democracynow.org/2026/7/6/headlines" },
            { title: "Punchbowl News", url: "https://punchbowl.news/" }
          ]
        },
        {
          id: 11,
          headline: "National Guard deployment in D.C. starts to unravel",
          category: "National Guard",
          date: "July 11, 2026",
          summary: "Minnesota Gov. Tim Walz pulled his state's National Guard troops out of Washington early, as pushback grows among Democratic governors against Trump's ongoing Guard deployment in the capital.",
          sources: [
            { title: "Headlines for July 06, 2026 | Democracy Now!", url: "https://www.democracynow.org/2026/7/6/headlines" }
          ]
        },
        {
          id: 5,
          headline: "Trump attends NATO summit in Ankara",
          category: "Foreign Policy",
          date: "July 8, 2026",
          summary: "The president traveled to Turkey for a NATO summit, his highest-profile foreign policy appearance of the week amid ongoing questions about U.S. commitment to the alliance.",
          sources: [
            { title: "Headlines for July 06, 2026 | Democracy Now!", url: "https://www.democracynow.org/2026/7/6/headlines" }
          ]
        },
        {
          id: 2,
          headline: "Sen. Mitch McConnell's extended absence draws scrutiny",
          category: "Congress",
          date: "Week of July 6, 2026",
          summary: "McConnell has now been hospitalized for nearly four weeks with limited details released — the latest in a string of extended congressional absences this year that's fueling concern about aging leadership in the Senate.",
          sources: [
            { title: "Punchbowl News", url: "https://punchbowl.news/" }
          ]
        },
        {
          id: 9,
          headline: "GOP weighs H-2A visa expansion for farm labor",
          category: "Congress",
          date: "July 10, 2026",
          summary: "Congressional Republicans are discussing expanding the H-2A agricultural visa program as part of broader immigration reform talks — a notable break from the administration's hardline enforcement posture.",
          sources: [
            { title: "Punchbowl News", url: "https://punchbowl.news/" }
          ]
        },
        {
          id: 1,
          headline: "Trump's July 4 “golden age” speech continues to reverberate",
          category: "White House",
          date: "July 4, 2026",
          summary: "His 40-minute Independence Day address — casting political opponents as communists posing an “existential threat” — kept generating commentary and pushback into the following week.",
          sources: [
            { title: "Headlines for July 06, 2026 | Democracy Now!", url: "https://www.democracynow.org/2026/7/6/headlines" }
          ]
        },
        {
          id: 3,
          headline: "AI chatbots enter campaign strategy",
          category: "Elections",
          date: "Week of July 6, 2026",
          summary: "Political campaigns are increasingly using AI-generated, personalized text conversations via chatbots to engage voters directly — an emerging trend getting fresh coverage this week as a preview of 2026 midterm tactics.",
          sources: [
            { title: "Politics : NPR", url: "https://www.npr.org/sections/politics/" }
          ]
        }
      ]
    }
  ]
};
