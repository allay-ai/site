import { Link } from 'react-router-dom'
import {
  byokLimits,
  cheapestEur,
  cheapestStars,
  plans,
  questionsFor,
  retention,
  soloOnSale,
  soloPlans,
  soloReleaseDays,
  trial,
} from '../data/plans.ts'
import { links, modsShipped } from '../data/site.ts'
import { count, eur, usd } from './format.ts'
import type { Copy } from './types.ts'

export const en: Copy = {
  htmlLang: 'en',
  meta: {
    title: 'Allay – an AI helper for your Minecraft server',
    description: modsShipped
      ? 'Players type /ask, and Allay answers from the game: inventory, chests, recipes, the server’s plugins. For Spigot, Paper, Fabric, and NeoForge, hosted or self-hosted.'
      : 'Players type /ask, and Allay answers from the game: inventory, chests, recipes, the server’s plugins. For Spigot and Paper, hosted or self-hosted.',
  },
  ui: {
    skipToContent: 'Skip to content',
    primaryNav: 'Primary',
    nav: {
      features: 'Features',
      pricing: 'Pricing',
      install: 'Install',
      faq: 'FAQ',
      media: 'Media',
      wiki: 'Wiki',
    },
    menu: 'Menu',
    closeMenu: 'Close menu',
    theme: {
      system: 'Theme: system. Switch to light',
      light: 'Theme: light. Switch to dark',
      dark: 'Theme: dark. Follow the system',
    },
    language: 'Language',
    github: 'Allay on GitHub',
    copy: 'Copy',
    copied: 'Copied',
    footer: {
      product: 'Allay',
      docs: 'Documentation',
      code: 'Source code',
      legal: 'Legal',
      privacy: 'Privacy policy',
      terms: 'Terms of service',
      serverWiki: 'Server wiki',
      pluginWiki: 'Plugin wiki',
      releases: 'Releases',
      madeBy: (
        <>
          Made by <a href={links.author}>Pavel Erokhin (mairwunnx)</a>. MIT licensed.
        </>
      ),
      notMojang:
        'Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.',
      textures:
        'The buttons, tabs, windows, and slots are Minecraft’s own textures, ©\u00a0Mojang Studios.',
    },
  },
  hero: {
    title: 'Ask your world anything',
    lead: (
      <>
        Type <code>/ask</code>, and Allay reads your game before it answers.
      </>
    ),
    platforms: 'Allay {version} for Minecraft 26.3, on a server or in your own world.',
    manual: 'Read the manual',
  },
  video: {
    label: 'Allay answers: the status above the hotbar, the tools it uses, then the answer',
    caption:
      'While Allay works, the line above the hotbar says what it’s doing, and every tool it uses leaves a line in chat.',
    pause: 'Pause',
    play: 'Play',
  },
  features: {
    title: 'It looks before it answers',
    lead: 'Allay reads the game through tools the plugin runs, so answers fit this player, this world, and this server.',
    moments: [
      {
        ask: 'which of my swords is better?',
        title: 'Answers from the game',
        body: 'Allay reads the inventory, the block under the crosshair, statistics, and advancements instead of guessing.',
        answer:
          'The diamond one with Sharpness V: 10 damage a hit, against 8 for your netherite sword without enchantments.',
      },
      {
        ask: 'how do I set a home here?',
        title: 'It knows this server',
        body: 'Mods’ items, data packs’ recipes, the plugins that really run, and the commands you may use here.',
        answer: 'Stand where you want it and run /sethome. EssentialsX gives it on this server.',
        buttons: ['/sethome'],
      },
      {
        ask: 'where did I put my redstone?',
        title: 'It finds your things and lights them up',
        body: 'It counts an item in chests up to 32 blocks around, and the chests that hold it glow for you alone.',
        answer:
          '2 stacks sit in the chest left of your furnace, and 14 more in the barrel under the stairs. I lit them up.',
        buttons: ['The way'],
      },
      {
        ask: 'take me back to where I died',
        title: 'The way to anything',
        body: 'The compass and a particle trail lead to a death point, a village, or a friend on the locator bar.',
        answer:
          'You died 230 blocks north-east, at -120 64 410. The compass points there, and the trail leads the way.',
      },
      {
        ask: 'smelt all my raw gold evenly',
        title: 'Agents do the chores',
        body: 'They sort chests, smelt, brew in rounds, and craft at a real table while you play.',
        answer:
          'An agent took it: 24 raw gold into 3 furnaces, 8 each, with exactly 3 coal. I’ll tell you when it’s done.',
      },
      {
        ask: 'why doesn’t my door open?',
        title: 'Redstone, debugged',
        body: 'Allay reads the machine you look at, and red marks show where the fault is.',
        answer: 'The dust runs past the door instead of into it. I marked the block in red.',
      },
      {
        ask: 'remember there’s an arrow trader here',
        title: 'It remembers you and your places',
        body: `Up to ${retention.memoryFacts} memories per player, places kept by dimension, all of it encrypted. /allay memory lists them.`,
        answer: 'Remembered: an arrow trader at -212 71 348.',
        buttons: ['The way'],
      },
      {
        ask: 'find a medieval house with a tower and put it in front of me',
        title: 'Real builds from your chests',
        body: 'Builds by their authors from Allay’s catalog: a preview only you see, then a builder takes the blocks from your chests. The server owner turns it on.',
        answer:
          'Here’s Medieval House I by b333nja: 32×34×26, 5457 blocks. It stands in front of you.',
        buttons: ['Turn', 'What it takes', 'Build it'],
      },
      {
        ask: 'how do I craft a beacon?',
        title: 'Recipes in the game’s window',
        body: 'This server’s own recipes, mods’ and data packs’ included, open in the game’s crafting window.',
        answer: 'Five glass, a Nether Star, and three obsidian on a crafting table.',
        buttons: ['Recipe'],
      },
      {
        ask: 'how do I brew night vision?',
        title: 'Brewing, step by step',
        body: 'Ingredients, order, and what extends a potion, with the brewing window to follow.',
        answer: 'An awkward potion, then a golden carrot. Add redstone, and it lasts 8 minutes.',
        buttons: ['Brewing'],
      },
      {
        ask: 'who sells Mending near me?',
        title: 'Villagers around you',
        body: 'Allay reads the trades of the villagers near you and shows the way to the one you need.',
        answer: 'A librarian 24 blocks west sells Mending for 32 emeralds.',
        buttons: ['Way', 'Villagers'],
      },
      {
        ask: 'in what order do I put the books on my sword?',
        title: 'Anvil plan',
        body: 'The order that costs the fewest levels, from the books you have.',
        answer: 'Sharpness V and Looting III first, then Mending: 21 levels in all.',
        buttons: ['Anvil'],
      },
      {
        ask: 'ask everyone politely for 12 diamonds for me',
        title: 'Writes to others for you',
        body: 'Allay drafts the message, and nothing goes out until you press Send.',
        answer: '“Hi all, could someone lend me 12 diamonds? I’ll pay you back tomorrow.”',
        buttons: ['Send'],
      },
      {
        ask: 'what did he write? reply that I have no diamonds',
        title: 'Reads the chat with you',
        body: 'Allay reads the last 72 hours of the chat as you saw it: it translates, counts who swore the most, and drafts a reply in the other player’s language.',
        answer:
          'Notch wrote in Spanish: “Anyone got diamonds?” You could reply: “Lo siento, no tengo diamantes”.',
        buttons: ['Reply'],
      },
      {
        ask: 'set a goal: 64 diamonds',
        title: 'Goals with a boss bar',
        body: 'A bar on top of the screen counts up as you go, and Allay knows your goals.',
        answer: 'Goal set: 64 diamonds. You already have 12.',
      },
      {
        ask: 'remind me in 10 minutes to check the furnace',
        title: 'Reminders',
        body: 'A sound and a line in chat, in 1 to 120 minutes.',
        answer: 'I’ll remind you at 14:40.',
      },
      {
        ask: 'is this a slime chunk?',
        title: 'Knows the chunk you stand in',
        body: 'Its coordinates, region file, slimes, and how long players spent there.',
        answer: 'Yes, chunk 9 7 is a slime chunk. Its region file is r.0.0.mca.',
      },
      {
        ask: 'when does night come?',
        title: 'Sees the world’s time',
        body: 'The world’s day, the time, and the weather come with every question.',
        answer: 'In about 6 minutes: it’s 16:30 on day 37, under a clear sky.',
      },
      {
        ask: 'sort my inventory, sword first',
        title: 'Inventory in order',
        body: 'Stacks merged and sorted, your pinned slots kept.',
        answer: 'Sorted: the sword is in the first slot, tools after it, blocks last.',
      },
      {
        ask: 'where’s the nearest village?',
        title: 'Finds structures and biomes',
        body: 'Villages, temples, cherry groves: where they are and how far.',
        answer: 'A plains village 340 blocks north-east, at 212 70 -310.',
        buttons: ['Way', 'Copy'],
      },
      {
        ask: 'how much XP do I need for level 30?',
        title: 'Exact numbers',
        body: 'The game’s formulas and exact calculations, not guesses.',
        answer: '1395 experience points from level 0.',
      },
      {
        ask: 'is my pickaxe about to break?',
        title: 'Watches your gear',
        body: 'Durability of what you hold and wear, and what would keep it.',
        answer: 'Your diamond pickaxe has 112 of 1561 uses left. Mending would keep it.',
      },
    ],
    example: 'Examples. Real answers depend on the player’s game.',
    speaker: 'Allay',
    thinking: 'is thinking…',
    more: (
      <>
        There’s more: a tidy inventory, buttons and windows, the anvil planned, fireworks to your
        design, goals and reminders, web search and exact math, five languages, and Allay Room, the
        admin panel. <Link to="/wiki/plugin/what-allay-can-do/">Everything Allay can do</Link>
      </>
    ),
    pager: { previous: 'Previous scenarios', next: 'More scenarios', page: '{page} / {pages}' },
  },
  shots: {
    title: 'The best of what players see',
    lead: 'Real screenshots and videos from servers with Allay.',
    items: [
      {
        file: 'answer',
        caption:
          'Buttons sit right in the answer: the recipe, the way to the village, coordinates to copy, a note, the next question.',
        alt: 'Allay’s answer in chat with Recipe, Way, Copy, Remember, and Yes buttons in the text',
      },
      {
        file: 'chat',
        title: 'What did he write?',
        caption:
          'Allay reads the chat, translates the line, and offers a reply in the other player’s language. Press Reply, and it goes out as yours.',
        alt: 'Notch writes in another language, Allay translates it and offers a reply with a Reply button, and the reply appears in chat from the player',
      },
      {
        file: 'say',
        title: 'A message for the others',
        caption: 'Ask Allay to write to the others for you. Nothing goes out until you press Send.',
        alt: 'Allay offers a polite message with a Send button, and the message appears in chat from the player',
      },
      {
        file: 'memory',
        caption:
          'What Allay remembers, in a window: pinned memories first, places nearest first, tags to filter by.',
        alt: 'The memory window with tags to filter by, two pinned memories with a star, and places marked by kind',
      },
      {
        file: 'consent',
        caption:
          'Before the first question, every player reads what Allay sends and keeps, and agrees.',
        alt: 'The window with Allay’s data notice and the I agree, No thanks, and Privacy policy buttons',
      },
      {
        file: 'trail',
        title: 'The way to a village',
        caption:
          'Ask for the way, and a trail of particles leads there, with an arrow at the top of the screen.',
        alt: 'A trail of cherry petals runs across a river to a savanna village, and the bar at the top reads Village, 100 blocks',
      },
      {
        file: 'chests',
        title: 'Where your things lie',
        caption:
          'Ask where something lies, and the chests that hold it glow with a label, even through the ground.',
        alt: 'Three chests by a river glow yellow with labels Diamond ×12, ×14, and ×8',
      },
      {
        file: 'build',
        title: 'A house from your chests',
        caption:
          'Ask for a build in your words, move its preview, see what it takes, and Allay builds it from your chests. Off until the server owner turns it on.',
        alt: 'A medieval house with a tower stands in a savanna; in front of it, the chests whose blocks it was built from',
      },
      {
        file: 'recipe',
        title: 'A recipe in the game’s window',
        caption:
          'The Recipe button opens the recipe in the game’s own window, with everything it takes.',
        alt: 'The recipe window for a beacon: glass, a Nether Star, and obsidian on a crafting table',
      },
      {
        file: 'memory-one',
        caption:
          'Each memory opens with its place and tags: show the way, pin it, edit it, or forget it.',
        alt: 'One memory: the iron farm with its tags, place, distance, and buttons to show the way, pin, edit, or forget it',
      },
      {
        file: 'sort',
        title: 'Chests in order',
        caption:
          'Ask to sort the chests around you: Allay shows the plan over them, and on your yes every item moves to its place.',
        alt: 'Six messy chests, labels over each with its category, then the same chests sorted',
      },
      {
        file: 'kitchen',
        title: 'Furnaces, smokers, and potions at once',
        caption:
          'One request starts agents side by side: the blast furnaces smelt, the smokers cook, the stands brew, then the ingots turn into blocks on the crafting table. The wait is sped up.',
        alt: 'Chests of raw iron, gold, and beef, a row of blast furnaces, smokers, and brewing stands at work, and the ingots, steaks, blocks, and potions in the inventory',
      },
    ],
    more: 'See everything in the gallery',
  },
  gallery: {
    meta: {
      title: 'Screenshots and videos – Allay',
      description:
        'Allay in the game: answers, the way to a village, glowing chests, recipes, memory, and a house built from a player’s chests.',
    },
    title: 'Media',
    lead: 'Every screenshot and recording from servers with Allay, one at a time.',
    previous: 'Previous',
    next: 'Next',
    position: '{index} of {total}',
    all: 'All screenshots and videos',
  },
  ask: {
    title: 'Three commands and a chat mode',
    lead: 'Allay answers in the language of the question.',
    commands: [
      { command: '/ask <question>', what: 'A private question: only you see it and the answer.' },
      {
        command: '/askall <question>',
        what: 'Everyone online sees the question and the answer, and friends can follow up.',
      },
      {
        command: '/askx <what to do>',
        what: 'Allay turns a request into commands and runs them as you. Operators only by default.',
      },
    ],
    chatTitle: 'Chat mode',
    chatLead: (
      <>
        <code>/allay chat</code> sends what you write in chat to Allay. The first character decides
        where a line goes:
      </>
    ),
    prefixes: [
      { input: 'how do I find netherite?', goes: 'To Allay, privately, like /ask' },
      { input: '! give me a stack of torches', goes: 'To Allay as commands, like /askx' },
      { input: '? where’s the nearest village?', goes: 'To everyone, like /askall' },
      { input: '~ brb', goes: 'To the ordinary chat' },
    ],
    youWrite: 'You write',
    itGoes: 'It goes',
  },
  privacy: {
    title: 'Helpful, never a cheat',
    lead: (
      <>
        Allay sees what the asking player could see. allay.chat follows the GDPR, Spain’s LOPDGDD,
        COPPA, and the CCPA/CPRA.
      </>
    ),
    items: [
      {
        title: 'Only the asker’s things',
        body: 'Other players appear only as the locator bar shows them: a name, a distance, a direction.',
      },
      {
        title: 'No items for regular players',
        body: 'Tools that give items or teleport go to operators only, and the plugin checks three times.',
      },
      {
        title: 'Claims and vanish respected',
        body: 'Allay opens only containers the player could open and never reveals a vanished player.',
      },
      {
        title: 'Age and agreement first',
        body: 'Below their country’s age of consent, Allay answers nothing and sends nothing.',
      },
      {
        title: 'Stored in the EU, sealed',
        body: 'On servers in Helsinki, Finland. Conversations and memories are sealed with AES-256-GCM.',
      },
      {
        title: 'Players control their data',
        body: (
          <>
            <code>/allay privacy</code> shows what’s kept, gives a 24-hour download link, and erases
            it.
          </>
        ),
      },
    ],
    more: (
      <>
        The <Link to="/privacy/">privacy policy</Link> has every detail, with{' '}
        <Link to="/privacy/#usa">a section for US residents</Link>.
      </>
    ),
  },
  install: {
    title: 'Three steps to the first answer',
    lead: (
      <>
        The plugin talks to the hosted backend at <code>allay.chat</code> out of the box. You can
        also run your own.
      </>
    ),
    steps: [
      {
        title: 'Drop in the jar',
        body: (
          <>
            {modsShipped ? (
              <>
                Put <code>allay-spigot.jar</code> into <code>plugins/</code> on Spigot or Paper, or
                the mod’s jar into <code>mods/</code> on Fabric or NeoForge, and restart the server.
              </>
            ) : (
              <>
                Put <code>allay-spigot.jar</code> into <code>plugins/</code> and restart the server.
              </>
            )}
          </>
        ),
      },
      {
        title: 'Pick who pays',
        body: (
          <>
            As an operator, or in your own world, run <code>/allay link</code> for a subscription,
            or put your own OpenRouter key into <code>provider.byok</code> and run{' '}
            <code>/allay reload</code>.
          </>
        ),
      },
      {
        title: 'Ask',
        body: (
          <>
            Type <code>/ask how do I craft a beacon?</code> Asking “what can you do?” makes Allay
            explain itself.
          </>
        ),
      },
    ],
    download: {
      spigot: 'Download for Paper and Spigot',
      fabric: 'Download for Fabric',
      neoforge: 'Download for NeoForge',
    },
    latest: 'Latest release: {version}, for Minecraft 26.3',
    allReleases: 'All releases',
    dockerTitle: 'Running itzg/minecraft-server?',
    dockerLead: (
      <>
        Give <code>PLUGINS</code>, or <code>MODS</code> for a mod, the jar’s address on allay.chat,
        and the container fetches Allay itself.
      </>
    ),
    storesTitle: 'Where to get it',
    storesNone: (
      <>
        Allay is on GitHub only for now. Modrinth and Hangar pages will follow; until then, take the
        jar from the releases.
      </>
    ),
    requirementsTitle: 'You need',
    requirements: [
      ...(modsShipped
        ? [
            'Spigot or Paper 26.3, or a fork like Purpur; Fabric 26.3 with Fabric API; or NeoForge 26.3',
            'Java 25',
            'Optional: GriefPrevention, PlaceholderAPI, Plan. For mods: Flan, Open Parties and Claims, LuckPerms',
          ]
        : [
            'Spigot or Paper 26.3, or a fork like Purpur',
            'Java 25',
            'Optional: GriefPrevention, PlaceholderAPI, Plan',
          ]),
    ],
  },
  pricing: {
    title: 'Pay for the model, nothing else',
    lead: 'Every answer costs money at the model’s provider. Your server picks who pays.',
    routes: {
      trial: {
        name: 'Trial',
        price: 'Free',
        line: `A new server gets ${usd(trial.budget, 'en')} of model costs for ${trial.days} days on our key, about ${questionsFor(trial.budget)} questions. No card, no Telegram.`,
      },
      byok: {
        name: 'Your own key',
        price: 'Free',
        line: (
          <>
            On allay.chat, with a key from <a href={links.openRouter}>OpenRouter</a> or any
            OpenAI-compatible API: up to {byokLimits.perMinute} questions a minute,{' '}
            {count(byokLimits.perDay, 'en')} a day, and {byokLimits.concurrent} at once.
          </>
        ),
      },
      hosted: {
        name: 'Subscription',
        line: 'Our key and our models. Pay by card on allay.chat or in Telegram Stars.',
      },
      solo: {
        name: 'Solo',
        line: 'For the mod in your own world: one player, a smaller limit, a smaller price.',
      },
      self: {
        name: 'Self-hosted',
        price: 'Free',
        line: 'Allay Server with Docker next to Minecraft: your key, no license, no limits.',
        cta: 'Host it yourself',
      },
    },
    from: 'from',
    byCard: 'by card',
    serverTitle: 'For a server',
    soloTitle: 'Solo, for your own world',
    tiers: { basic: 'Basic, on {model}', advanced: 'Advanced, on {model}' },
    plans: { week: 'Week', month: 'Month', year: 'Year' },
    period: '{days} days',
    renews: 'renews by itself',
    renewsByCard: 'renews by itself by card',
    budget: '{budget} of model costs',
    budgetCapped: '{budget} of model costs, at most {cap} in each 30 days',
    tiersNote:
      'Advanced answers on a stronger model. Questions run on the best tier that still has money, and the trial runs on Basic.',
    soloNote: `A singleplayer or LAN world with the Fabric or NeoForge mod, no cheats needed. It answers you alone; its payer can hand it on once every ${soloReleaseDays} days.`,
    steps: [
      'Install Allay: questions work at once, on the trial',
      <>
        Run <code>/allay link</code> as an operator or in your own world, and open the link
      </>,
      <>
        Pay by card on allay.chat, or in Stars in <a href={links.bot}>@AllayChatBot</a>
      </>,
      <>
        See the plan and its limit in <code>/allay status</code>
      </>,
    ],
    cta: 'Install Allay',
    more: (
      <>
        Need higher limits? Write to <a href={links.supportEmail}>support@allay.chat</a> or to{' '}
        <a href={links.authorTelegram}>@mairwunnx</a> on Telegram.
      </>
    ),
    how: [
      'The limit is money, not a number of questions: what your server’s questions really cost at the provider.',
      `A question on today’s model costs about $0.005, so a month buys about ${questionsFor(plans[1].budget)} questions.`,
      'By card, Polar sells the subscription as our reseller, VAT included, and you cancel it in Polar’s customer portal. Telegram is only for Stars.',
    ],
  },
  pay: {
    meta: {
      title: 'Pay for Allay – Allay',
      description:
        'Your server’s plan on allay.chat: its limit, its servers, and a subscription by card or in Telegram Stars.',
    },
    loading: 'Allay is looking up your server…',
    kind: { server: 'Server license', solo: 'Solo license, for one player' },
    unnamed: 'A server without a name',
    state: {
      fresh: 'No subscription yet. The first question in the game starts a free trial.',
      trialActive: 'The free trial is on. Subscribe to keep Allay answering after it ends.',
      trialEnded: 'The free trial is over. Subscribe, and Allay answers again at once.',
      trialBusy:
        'Lots of people are trying Allay right now, and the free questions have run out. Come back in {hours} h, or subscribe.',
      trialBusyLater:
        'Lots of people are trying Allay right now, and the free questions have run out. Subscribe to start at once.',
      renews: 'Subscription active. It renews on {date}.',
      renewsStars: 'Subscription active. It renews in Telegram Stars on {date}.',
      active: 'Subscription active until {date}.',
      cancelled: 'Subscription active until {date}. Its renewal is cancelled.',
      granted: 'Allay answers until {date}, no subscription needed.',
      ended: 'The subscription ended on {date}.',
      blocked:
        'This server is blocked on allay.chat. Write to support if you think it’s a mistake.',
    },
    limit: {
      label: 'Limit used',
      used: '{percent}%',
      resets: 'Fills up again on {date}',
      trialEnds: 'The trial ends on {date}',
      tier: 'Questions run on {tier}',
    },
    network: {
      title: '{count} servers on this license',
      note: 'One subscription covers the whole network: its servers share one limit.',
      software: 'Unknown software',
      lastSeen: 'Last question {date}',
    },
    plans: {
      title: 'Subscribe',
      lead: 'Pay by card through Polar, the shop that sells Allay. Cancel any time in Polar’s portal.',
      names: { week: 'Week', month: 'Month', year: 'Year' },
      tiers: { basic: 'Basic, on {model}', advanced: 'Advanced, on {model}' },
      tierNames: { basic: 'Basic', advanced: 'Advanced' },
      offers: 'Just for this server',
      offerName: 'Personal offer',
      was: 'instead of {price}',
      period: '{days} days',
      questions: 'About {questions} questions',
      capped: 'At most {cap} of them in each 30 days',
      renewsMonth: 'Renews every month until you cancel',
      renewsYear: 'Renews every year until you cancel',
      saving: 'The price of {months} months: {saving} less than a year of months',
      payCard: 'Pay {price}',
      starsOnly: 'In Telegram Stars only',
      starsLine: 'In Telegram Stars: {list}.',
      payStars: 'Pay with Stars',
      none: 'Nothing is for sale to this license now.',
    },
    promo: {
      summary: 'I have a promo code',
      label: 'Promo code',
      apply: 'Apply',
      remove: 'Remove',
      applied:
        'Code {code} applied: the new prices are on the plans it lowers. The bot gets it too when you pay with Stars.',
      gift: 'This code gives {days} days on {tier} for free.',
      redeem: 'Get it',
      redeemed: 'Done: the days are on this server.',
      problems: {
        unknown: 'No such code, or it no longer works.',
        not_started: 'This code doesn’t work yet.',
        expired: 'This code has expired.',
        used_up: 'This code has been used up.',
        used: 'This server has used this code already.',
      },
      tooMany: 'Too many codes tried. Try again in {minutes} min.',
      failed: 'allay.chat didn’t answer. Try again in a minute.',
    },
    checkout: {
      opening: 'Opening Polar…',
      unavailable: 'This plan can’t be paid by card right now. Reload the page.',
      tooMany: 'Too many tries. Wait a few minutes, then try again.',
      failed: 'Polar didn’t answer. Try again in a minute.',
    },
    waiting: {
      title: 'Payment received',
      body: 'Polar is confirming it. This page updates by itself.',
      slow: 'It takes longer than usual. Keep this page open, or check /allay status in the game in a few minutes.',
    },
    done: {
      title: 'Subscription active',
      steps: [
        'Allay answers again right away, no restart needed.',
        <>
          <code>/allay status</code> shows the plan and the limit.
        </>,
        'Polar emails the receipt. Keep it: its order number moves the subscription if you ever lose license.key.',
      ],
      back: 'Back to the server',
    },
    manage: {
      title: 'Your subscription',
      portal: 'Open Polar’s portal',
      portalNote:
        'Cancel or change the card there. Polar signs you in with a code sent to the payer’s email.',
      bot: 'Open @AllayChatBot',
      botNote: 'This subscription renews in Telegram Stars. Stop it in the bot.',
    },
    solo: {
      title: 'The player',
      bound: 'A Solo license answers one player, the first who asked.',
      free: 'The license waits for its player: the first one who asks keeps it.',
      release: 'Hand it to another player',
      released: 'Done. The next player who asks gets the license.',
      wait: 'You can hand it on again on {date}.',
      failed: 'That didn’t work. Try again in a minute.',
    },
    transfer: {
      summary: 'I already have a subscription',
      lead: 'Lost license.key, or set the server up again? Move your card subscription here with the email and the order number from Polar’s receipt. The old key stops working.',
      email: 'Email',
      order: 'Order number',
      orderHelp: 'As Polar’s receipt shows it.',
      submit: 'Move the subscription',
      notFound:
        'No card subscription matches this email and order number. Check both in Polar’s receipt.',
      tooMany: 'Too many tries. Try again in {minutes} min.',
      failed: 'Polar didn’t answer. Try again in a minute.',
      done: 'The subscription moved to this server. The old key no longer works.',
    },
    invalid: {
      title: 'This link has expired',
      copy: 'Copy /allay link',
      body: (
        <>
          A pay link works for 24 hours, and a new one replaces it. Run <code>/allay link</code> in
          the game for a fresh one.
        </>
      ),
      front: 'Front page',
    },
    failed: {
      title: 'allay.chat didn’t answer',
      body: 'It may be restarting. Try again in a minute.',
      retry: 'Try again',
    },
  },
  faq: {
    title: 'Questions server owners ask',
    items: [
      {
        question: 'Where does Allay run?',
        answer: modsShipped
          ? 'On Spigot, Paper, and their forks as a plugin, and on Fabric and NeoForge 26.3 as a mod, on a dedicated server or in your own world. Players who join need nothing in their game.'
          : 'On Spigot, Paper, and their forks, as a plugin. Players who join need nothing in their game.',
      },
      {
        question: 'What does it cost?',
        answer: (
          <>
            Nothing on allay.chat with your own AI key. A new server tries our models free for{' '}
            {trial.days} days. A subscription for a server costs {eur(cheapestEur(plans), 'en')} a
            month by card, or from {cheapestStars(plans)} ⭐ a week in Stars
            {soloOnSale && (
              <>
                , and Solo, for the mod in your own world, from {eur(cheapestEur(soloPlans), 'en')}{' '}
                or {cheapestStars(soloPlans)} ⭐
              </>
            )}
            . Your own backend is free. See <Link to="/#pricing">pricing</Link>.
          </>
        ),
      },
      {
        question: 'Do I need my own AI key?',
        answer:
          'No. A subscription runs on allay.chat’s key and model. With a key of your own from OpenRouter or another OpenAI-compatible API, you pay its provider and pick any model that can call tools.',
      },
      {
        question: 'Can players cheat with it?',
        answer: (
          <>
            No. Tools that give items or change the world are for operators only, checked three
            times. Agents only move a player’s own things and craft from real ingredients. The one
            gift is <strong>[Take the book]</strong>: a written book with Allay’s long answer, once.
          </>
        ),
      },
      {
        question: 'Can Allay give away where other players are?',
        answer:
          'Only what the asker’s locator bar already shows: a name, a distance, and a direction. Whoever hides from the bar, crouching, under a pumpkin, or invisible, hides from Allay too.',
      },
      {
        question: 'What happens to my players’ data?',
        answer: (
          <>
            On allay.chat, before a first question, Allay shows each player what it sends and keeps,
            asks their age, and waits for a yes. It then keeps a session for {retention.sessionDays}{' '}
            days and up to {retention.memoryFacts} facts and places, all encrypted, until the player
            erases them with <code>/allay privacy</code>. The{' '}
            <Link to="/privacy/">privacy policy</Link> has the details.
          </>
        ),
      },
      {
        question: 'Can I cap what players spend?',
        answer: (
          <>
            Yes. A monthly budget splits fairly between the player tiers you give with permissions.
            See{' '}
            <Link to="/wiki/plugin/paying-for-the-model/#limits-per-player">limits per player</Link>
            .
          </>
        ),
      },
      {
        question: 'Can I host everything myself?',
        answer: (
          <>
            Yes. Allay Server is open source and runs in Docker next to Minecraft, with no billing
            and no limits, and nothing passes through allay.chat. See{' '}
            <Link to="/#self-hosting">self-hosting</Link>.
          </>
        ),
      },
      {
        question: 'Which languages does it speak?',
        answer:
          'Allay answers in the language of the question. Its buttons, windows, and messages come in English, Russian, Spanish, Portuguese, and German, picked by the player’s country or game language, or with /allay language.',
      },
    ],
  },
  closing: {
    title: 'See it on a real server',
    body: 'Allay runs on Moonlands, a hard survival server with friends. Join and ask it something.',
    cta: 'Visit Moonlands',
    address: 'minecraft.mairwunnx.com',
  },
}
