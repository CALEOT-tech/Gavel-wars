"use strict";

const STARTING_CASH = 100_000_000;
const RUMOR_COST = 5_000_000;
const MAX_LOAN = 50_000_000;
const BOT_RESPONSE_DELAY = 500;
const TOTAL_ROUNDS = 8;
const LOTS_PER_ROUND = 3;
const PROFILE_KEY = "gavelwars.profile.v1";
const THEME_KEY = "gavelwars.theme.v1";
const UMAMI_WEBSITE_ID = import.meta.env.VITE_UMAMI_WEBSITE_ID;
const CHART_COLORS = ["#a64f34", "#35634d", "#66859a", "#b17a38", "#775f80"];

const COMPANY_TEMPLATES = [
  { name: "Northstar Data", sector: "Technology", value: 42_000_000, income: 2_700_000, risk: "Low", ticker: "ND" },
  { name: "Prism Labs", sector: "Technology", value: 36_000_000, income: 2_500_000, risk: "Medium", ticker: "PL" },
  { name: "Apex Cloud", sector: "Technology", value: 54_000_000, income: 3_000_000, risk: "High", ticker: "AC" },
  { name: "Kora Systems", sector: "Technology", value: 27_000_000, income: 2_000_000, risk: "Medium", ticker: "KS" },
  { name: "Meridian Gas", sector: "Energy", value: 75_000_000, income: 4_800_000, risk: "High", ticker: "MG" },
  { name: "Cedar Fuels", sector: "Energy", value: 47_000_000, income: 3_700_000, risk: "Medium", ticker: "CF" },
  { name: "HelioGrid", sector: "Energy", value: 61_000_000, income: 4_100_000, risk: "High", ticker: "HG" },
  { name: "Tidewater Renewables", sector: "Energy", value: 35_000_000, income: 2_400_000, risk: "High", ticker: "TR" },
  { name: "TerraNova Farms", sector: "Agriculture", value: 33_000_000, income: 2_400_000, risk: "Low", ticker: "TF" },
  { name: "HarvestLink Foods", sector: "Agriculture", value: 41_000_000, income: 3_300_000, risk: "Medium", ticker: "HF" },
  { name: "GreenVale Produce", sector: "Agriculture", value: 28_000_000, income: 2_800_000, risk: "Medium", ticker: "GP" },
  { name: "Savanna Agro", sector: "Agriculture", value: 24_000_000, income: 1_900_000, risk: "High", ticker: "SA" },
  { name: "District Eight", sector: "Property", value: 58_000_000, income: 3_000_000, risk: "Low", ticker: "D8" },
  { name: "Crescent Estates", sector: "Property", value: 63_000_000, income: 3_500_000, risk: "Medium", ticker: "CE" },
  { name: "Harbour Point", sector: "Property", value: 48_000_000, income: 2_600_000, risk: "Medium", ticker: "HP" },
  { name: "UrbanLedger", sector: "Property", value: 34_000_000, income: 2_800_000, risk: "High", ticker: "UL" },
  { name: "Daily Basket", sector: "Consumer", value: 39_000_000, income: 3_200_000, risk: "Low", ticker: "DB" },
  { name: "Morrow Retail", sector: "Consumer", value: 30_000_000, income: 2_500_000, risk: "Medium", ticker: "MR" },
  { name: "CraftHouse Goods", sector: "Consumer", value: 26_000_000, income: 2_100_000, risk: "Low", ticker: "CG" },
  { name: "Mono Living", sector: "Consumer", value: 31_000_000, income: 2_300_000, risk: "Medium", ticker: "ML" },
  { name: "Axis Pharma", sector: "Healthcare", value: 67_000_000, income: 4_000_000, risk: "High", ticker: "AP" },
  { name: "WellSpring Care", sector: "Healthcare", value: 44_000_000, income: 3_400_000, risk: "Low", ticker: "WC" },
  { name: "MedNova Diagnostics", sector: "Healthcare", value: 52_000_000, income: 3_600_000, risk: "High", ticker: "MD" },
  { name: "LifeSpan Clinics", sector: "Healthcare", value: 36_000_000, income: 3_000_000, risk: "Medium", ticker: "LC" },
];

const NEWS_EVENTS = [
  { sector: "Technology", effect: 0.17, headline: "Public cloud contracts widen", detail: "A new wave of enterprise and public-sector contracts sends demand toward digital infrastructure.", rumor: "A procurement memo suggests several government agencies are extending cloud-service contracts." },
  { sector: "Technology", effect: -0.16, headline: "New data rules raise the bar", detail: "Compliance costs rise across the technology sector as fresh data-protection rules take effect.", rumor: "A draft data-handling rule is circulating that could force technology firms to fund costly compliance reviews." },
  { sector: "Energy", effect: 0.15, headline: "Regional demand lifts energy prices", detail: "Stronger industrial demand gives established energy suppliers a short-term tailwind.", rumor: "Freight operators and manufacturers are reportedly locking in extra fuel deliveries for a busier quarter." },
  { sector: "Energy", effect: -0.18, headline: "Major petroleum stake sale rattles energy markets", detail: "A leading petroleum investor is selling down a major stake as extra fuel supplies squeeze margins across the sector.", rumor: "A broker note points to a major petroleum investor selling down a domestic stake while fuel storage terminals fill up." },
  { sector: "Agriculture", effect: 0.18, headline: "₦10bn farm package lifts crop forecasts", detail: "A government irrigation and seed program, alongside a strong growing season, improves forecasts for producers and food processors.", rumor: "A budget note reportedly earmarks ₦10 billion for farm irrigation and seed suppliers before planting orders close." },
  { sector: "Agriculture", effect: -0.15, headline: "Logistics bottleneck slows harvests", detail: "Transport disruption delays deliveries and squeezes margins across the food supply chain.", rumor: "Hauliers on a major farm-to-market route are reporting delays, with food shipments spoiling before delivery." },
  { sector: "Property", effect: 0.14, headline: "New transit plan unlocks districts", detail: "A major transport investment changes the outlook for several growing urban areas.", rumor: "Land agents say surveyors are already mapping parcels near a transit route awaiting final approval." },
  { sector: "Property", effect: -0.17, headline: "Financing costs cool property demand", detail: "Higher borrowing costs put pressure on buyers and developers across the property market.", rumor: "Mortgage lenders are quietly raising rates, and developers say buyers are delaying project closings." },
  { sector: "Consumer", effect: 0.15, headline: "Consumer confidence turns upward", detail: "Improved household sentiment boosts forecasts for retailers and everyday brands.", rumor: "Retailers report fuller weekend baskets and larger forward orders after a lift in household confidence." },
  { sector: "Consumer", effect: -0.14, headline: "Households pull back on spending", detail: "A cautious spending season squeezes discretionary purchases and retail expectations.", rumor: "Shop owners say customers are trading down while retailers mark down more unsold stock." },
  { sector: "Healthcare", effect: 0.16, headline: "Public health investment expands", detail: "New public and private investment creates fresh demand for care and diagnostics.", rumor: "A new public-health funding package is expected to send tenders to clinics and diagnostic providers." },
  { sector: "Healthcare", effect: -0.13, headline: "Major health investor pauses clinic expansion", detail: "The country's largest private healthcare backer is pulling funding from new clinics while delayed procurement squeezes providers.", rumor: "Hospital operators say their biggest private backer has paused a clinic expansion and pushed equipment orders into next quarter." },
];

const SECTORS = ["Technology", "Energy", "Agriculture", "Property", "Consumer", "Healthcare"];
const BASE_PROFILE = {
  playerName: "",
  gamesPlayed: 0,
  wins: 0,
  bestNetWorth: 0,
};

const app = document.querySelector("#app");
const topBest = document.querySelector("#top-best");
const themeToggle = document.querySelector("#theme-toggle");
const pendingAnalyticsEvents = [];
let profile = loadProfile();
let game = null;
let notificationTimer = 0;
let profileMessage = "";

function flushAnalyticsEvents() {
  if (typeof window.umami?.track !== "function") {
    pendingAnalyticsEvents.length = 0;
    console.warn("Umami loaded without its event tracker; queued analytics events were not sent.");
    return;
  }

  while (pendingAnalyticsEvents.length) {
    const [eventName, eventData] = pendingAnalyticsEvents.shift();
    try {
      window.umami.track(eventName, eventData);
    } catch (error) {
      console.warn("Could not send a Gavel Wars analytics event.", error);
    }
  }
}

function trackAnalyticsEvent(eventName, eventData) {
  if (!UMAMI_WEBSITE_ID) return;

  if (typeof window.umami?.track !== "function") {
    pendingAnalyticsEvents.push([eventName, eventData]);
    return;
  }

  try {
    window.umami.track(eventName, eventData);
  } catch (error) {
    console.warn("Could not send a Gavel Wars analytics event.", error);
  }
}

if (UMAMI_WEBSITE_ID) {
  const analyticsScript = document.createElement("script");
  analyticsScript.defer = true;
  analyticsScript.src = "https://cloud.umami.is/script.js";
  analyticsScript.dataset.websiteId = UMAMI_WEBSITE_ID;
  analyticsScript.dataset.autoTrack = "false";
  analyticsScript.dataset.domains = window.location.hostname;
  analyticsScript.addEventListener("load", flushAnalyticsEvents);
  analyticsScript.addEventListener("error", () => {
    pendingAnalyticsEvents.length = 0;
    console.warn("Umami could not be loaded; completed-season analytics are unavailable.");
  });
  document.head.append(analyticsScript);
}

function loadProfile() {
  try {
    const saved = localStorage.getItem(PROFILE_KEY);
    if (!saved) return { ...BASE_PROFILE };
    const parsed = JSON.parse(saved);
    return {
      ...BASE_PROFILE,
      playerName: typeof parsed.playerName === "string" ? parsed.playerName.slice(0, 24) : "",
      gamesPlayed: Number.isInteger(parsed.gamesPlayed) && parsed.gamesPlayed >= 0 ? parsed.gamesPlayed : 0,
      wins: Number.isInteger(parsed.wins) && parsed.wins >= 0 ? parsed.wins : 0,
      bestNetWorth: Number.isFinite(parsed.bestNetWorth) && parsed.bestNetWorth >= 0 ? parsed.bestNetWorth : 0,
    };
  } catch (error) {
    console.warn("Could not read the saved Gavel Wars profile; a new local profile will be used.", error);
    profileMessage = "Your saved profile could not be read. A new local profile is ready.";
    return { ...BASE_PROFILE };
  }
}

function saveProfile() {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
  } catch (error) {
    console.error("Could not save the Gavel Wars profile in this browser.", error);
    profileMessage = "This browser could not save your local record.";
  }
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function money(value) {
  const amount = Number(value) || 0;
  if (Math.abs(amount) >= 1_000_000) {
    return `₦${(amount / 1_000_000).toLocaleString("en-NG", { maximumFractionDigits: 1 })}m`;
  }
  return `₦${Math.round(amount / 1_000).toLocaleString("en-NG")}k`;
}

function shortName(name) {
  return name.split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

function randomItem(items) {
  return items[Math.floor(Math.random() * items.length)];
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [result[index], result[swapIndex]] = [result[swapIndex], result[index]];
  }
  return result;
}

function clamp(value, minimum, maximum) {
  return Math.min(maximum, Math.max(minimum, value));
}

function getNetWorth(player) {
  return player.cash
    + player.holdings.reduce((total, company) => total + company.marketValue, 0)
    - (player.loanBalance || 0);
}

function getPlayer() {
  return game.players[0];
}

function getCompany(id) {
  return game.allCompanies.find((company) => company.id === id);
}

function companySignals(company) {
  return {
    incomeYield: company.currentIncome / company.marketValue,
    valueChange: company.marketValue / company.baseValue - 1,
    incomeChange: company.currentIncome / company.baseIncome - 1,
  };
}

function signedPercent(value) {
  const percent = Math.round(value * 100);
  return `${percent > 0 ? "+" : ""}${percent}%`;
}

function getInitialTheme() {
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
  } catch (error) {
    console.warn("Could not read the saved Gavel Wars theme preference.", error);
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function applyTheme(theme, save = false) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#171b18" : "#f1efe8";

  const nextTheme = theme === "dark" ? "light" : "dark";
  themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
  themeToggle.setAttribute("aria-label", `Switch to ${nextTheme} mode`);
  themeToggle.title = `Switch to ${nextTheme} mode`;
  themeToggle.querySelector(".theme-icon").textContent = theme === "dark" ? "☼" : "☾";
  themeToggle.querySelector(".theme-label").textContent = theme === "dark" ? "Light" : "Dark";

  if (!save) return;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.warn("Could not save the Gavel Wars theme preference.", error);
  }
}

function getRoundSynergies(player) {
  const counts = new Map();
  player.holdings.forEach((company) => {
    counts.set(company.sector, (counts.get(company.sector) || 0) + 1);
  });
  return [...counts.entries()]
    .filter(([, count]) => count >= 2)
    .map(([sector, count]) => ({ sector, count }));
}

function updateTopbar() {
  if (topBest) topBest.textContent = profile.bestNetWorth ? money(profile.bestNetWorth) : "—";
}

function makeBot(id, name, style, favoriteSector = "") {
  return {
    id,
    name,
    style,
    favoriteSector,
    cash: STARTING_CASH,
    loanBalance: 0,
    loanRepaid: 0,
    holdings: [],
    history: [STARTING_CASH],
  };
}

function startGame(name) {
  const playerName = name.trim().slice(0, 24) || profile.playerName || "Investor";
  profile.playerName = playerName;
  saveProfile();

  const companies = shuffle(COMPANY_TEMPLATES).map((template, index) => ({
    ...template,
    id: `${template.ticker}-${index}`,
    baseValue: template.value,
    baseIncome: template.income,
    marketValue: template.value,
    currentIncome: template.income,
    ownerId: "",
  }));

  const trendSector = randomItem(SECTORS);
  const players = [
    {
      id: "player",
      name: playerName,
      style: "You",
      favoriteSector: "",
      cash: STARTING_CASH,
      loanBalance: 0,
      loanRepaid: 0,
      holdings: [],
      history: [STARTING_CASH],
    },
    makeBot("bot-shark", "Mara Voss", "Aggressive shark"),
    makeBot("bot-value", "Kofi Mensah", "Value hunter"),
    makeBot("bot-trend", "Ada Bello", "Trend chaser", trendSector),
    makeBot("bot-opportunist", "Tunde Okafor", "Opportunist"),
  ];

  game = {
    phase: "briefing",
    round: 1,
    startedAt: Date.now(),
    players,
    allCompanies: companies,
    deck: companies,
    roundLots: [],
    lotIndex: 0,
    roundEvent: randomItem(NEWS_EVENTS),
    rumorBought: false,
    rumorText: "",
    auction: null,
    eventPayouts: [],
    eventSynergies: [],
    finalStandings: [],
  };
  prepareRound();
  render();
}

function prepareRound() {
  const firstCompany = (game.round - 1) * LOTS_PER_ROUND;
  game.roundLots = game.deck.slice(firstCompany, firstCompany + LOTS_PER_ROUND);
  game.lotIndex = 0;
  game.roundEvent = randomItem(NEWS_EVENTS);
  game.rumorBought = false;
  game.rumorText = "";
  game.auction = null;
  game.phase = "briefing";
}

function startAuction() {
  game.phase = "auction";
  createAuction();
  render();
  if (game.auction.processing) window.setTimeout(processBotResponses, BOT_RESPONSE_DELAY);
}

function createAuction() {
  const company = game.roundLots[game.lotIndex];
  const bots = game.players.slice(1);
  const aiStarts = Math.random() < 0.35;
  game.auction = {
    companyId: company.id,
    currentBid: 0,
    leaderId: "",
    playerActive: true,
    activeBotIds: new Set(bots.map((player) => player.id)),
    botResponseOrder: shuffle(bots),
    botBidAdjustments: new Map(bots.map((bot) => [bot.id, Math.random() * 0.6 - 0.3])),
    botResponseIndex: 0,
    botCycleStartingBid: 0,
    awaitingPlayer: !aiStarts,
    processing: aiStarts,
    closed: false,
    log: [],
    result: "",
  };
}

function openingBid(company) {
  return Math.round((company.marketValue * 0.45) / 500_000) * 500_000;
}

function bidIncrement(company) {
  return Math.max(1_000_000, Math.round((company.marketValue * 0.05) / 500_000) * 500_000);
}

function nextBidAmount() {
  const company = getCompany(game.auction.companyId);
  return game.auction.currentBid === 0
    ? openingBid(company)
    : game.auction.currentBid + bidIncrement(company);
}

function botMaximumBid(bot, company, auction) {
  const signals = companySignals(company);
  let multiplier = 1;
  if (bot.style === "Aggressive shark") multiplier = 1.1;
  if (bot.style === "Value hunter") multiplier = 1;
  if (bot.style === "Trend chaser") {
    multiplier = company.sector === bot.favoriteSector ? 1.08 : 0.88;
  }
  if (bot.style === "Opportunist") multiplier = 1.03;

  const ownsSector = bot.holdings.some((holding) => holding.sector === company.sector);
  if (ownsSector) multiplier += 0.06;
  if (company.risk === "High") multiplier -= bot.style === "Value hunter" ? 0.12 : 0.07;
  if (company.risk === "Low" && bot.style === "Value hunter") multiplier += 0.03;
  multiplier += clamp((signals.incomeYield - 0.06) * 0.75, -0.04, 0.06);
  multiplier += clamp(signals.valueChange * 0.1, -0.05, 0.05);
  multiplier += auction.botBidAdjustments.get(bot.id);

  return Math.min(bot.cash + loanCapacity(bot), company.marketValue * multiplier);
}

function loanCapacity(player) {
  return Math.max(0, MAX_LOAN - player.loanBalance);
}

function issueLoan(player, amount) {
  if (!Number.isSafeInteger(amount) || amount <= 0 || amount > loanCapacity(player)) return false;
  player.cash += amount;
  player.loanBalance += amount;
  return true;
}

function pushAuctionLog(message) {
  game.auction.log.unshift(message);
  game.auction.log = game.auction.log.slice(0, 8);
}

function playerBid() {
  if (!game?.auction?.awaitingPlayer || game.auction.closed) return;
  const player = getPlayer();
  const amount = nextBidAmount();
  if (amount > player.cash) {
    showNotification("You do not have enough cash for that bid.");
    return;
  }

  game.auction.currentBid = amount;
  game.auction.leaderId = player.id;
  game.auction.botCycleStartingBid = amount;
  game.auction.awaitingPlayer = false;
  game.auction.processing = true;
  pushAuctionLog(`You bid ${money(amount)}.`);
  render();
  window.setTimeout(processBotResponses, BOT_RESPONSE_DELAY);
}

function playerPass() {
  if (!game?.auction?.awaitingPlayer || game.auction.closed) return;
  game.auction.playerActive = false;
  game.auction.awaitingPlayer = false;
  game.auction.processing = true;
  pushAuctionLog("You passed on this lot.");
  render();
  window.setTimeout(processBotResponses, BOT_RESPONSE_DELAY);
}

function processBotResponses() {
  if (!game?.auction || game.auction.closed) return;
  const auction = game.auction;
  const company = getCompany(auction.companyId);
  const bots = auction.botResponseOrder;
  const bot = bots[auction.botResponseIndex];

  if (bot) {
    auction.botResponseIndex += 1;
    let updated = false;

    if (auction.activeBotIds.has(bot.id) && auction.leaderId !== bot.id) {
      const nextBid = nextBidAmount();
      if (nextBid <= botMaximumBid(bot, company, auction)) {
        const borrowed = Math.max(0, Math.ceil(nextBid - bot.cash));
        if (borrowed > 0 && !issueLoan(bot, borrowed)) {
          auction.activeBotIds.delete(bot.id);
          pushAuctionLog(`${bot.name} passed.`);
        } else {
          if (borrowed > 0) pushAuctionLog(`${bot.name} borrowed ${money(borrowed)} to keep bidding.`);
          auction.currentBid = nextBid;
          auction.leaderId = bot.id;
          pushAuctionLog(`${bot.name} raised to ${money(nextBid)}.`);
        }
      } else {
        auction.activeBotIds.delete(bot.id);
        pushAuctionLog(`${bot.name} passed.`);
      }
      updated = true;
    }

    if (updated) render();
    if (auction.botResponseIndex < bots.length) {
      window.setTimeout(processBotResponses, BOT_RESPONSE_DELAY);
      return;
    }
  }

  const cycleHadBid = auction.currentBid > auction.botCycleStartingBid;
  auction.botResponseIndex = 0;
  auction.botCycleStartingBid = auction.currentBid;
  auction.botResponseOrder = shuffle(bots);

  if (auction.playerActive && auction.leaderId !== "player") {
    auction.awaitingPlayer = true;
    auction.processing = false;
    render();
    return;
  }

  const hasActiveChallenger = bots.some((candidate) =>
    auction.activeBotIds.has(candidate.id) && candidate.id !== auction.leaderId
  );
  if (!cycleHadBid || !hasActiveChallenger) {
    closeAuction();
    return;
  }

  window.setTimeout(processBotResponses, BOT_RESPONSE_DELAY);
}

function closeAuction() {
  const auction = game.auction;
  const company = getCompany(auction.companyId);
  const winner = game.players.find((player) => player.id === auction.leaderId);

  if (winner) {
    winner.cash -= auction.currentBid;
    winner.holdings.push(company);
    company.ownerId = winner.id;
    auction.result = `${winner.name} secured ${company.name} for ${money(auction.currentBid)}.`;
  } else {
    auction.result = `${company.name} received no bids and stays on the board.`;
  }

  auction.closed = true;
  auction.processing = false;
  auction.awaitingPlayer = false;
  pushAuctionLog(auction.result);
  render();
}

function advanceLot() {
  if (!game.auction?.closed) return;
  game.lotIndex += 1;
  if (game.lotIndex < LOTS_PER_ROUND) {
    createAuction();
    render();
    if (game.auction.processing) window.setTimeout(processBotResponses, BOT_RESPONSE_DELAY);
    return;
  }
  settleRound();
}

function buyRumor() {
  const player = getPlayer();
  if (game.phase !== "briefing" || game.rumorBought || player.cash < RUMOR_COST) return;
  player.cash -= RUMOR_COST;
  game.rumorBought = true;
  game.rumorText = game.roundEvent.rumor;
  showNotification("Trade-desk lead acquired. It points to this round's upcoming news.");
  render();
}

function borrowMoney(amount) {
  const player = getPlayer();
  const available = loanCapacity(player);
  if (game.phase === "results" || !Number.isSafeInteger(amount) || amount <= 0 || amount > available) {
    showNotification(`Enter an amount from ₦1 to ${money(available)}.`);
    return;
  }

  issueLoan(player, amount);
  showNotification(`${money(amount)} added to your cash. Repayment is due at season end.`);
  render();
}

function settleRound() {
  const event = game.roundEvent;
  const payouts = [];
  const synergies = [];

  game.allCompanies.forEach((company) => {
    const riskFactor = company.risk === "High" ? 1.25 : company.risk === "Low" ? 0.8 : 1;
    const marketChange = company.sector === event.sector
      ? event.effect * riskFactor
      : -Math.sign(event.effect) * 0.006;
    const incomeChange = company.sector === event.sector
      ? event.effect * riskFactor * 0.55
      : -Math.sign(event.effect) * 0.002;

    company.marketValue = clamp(
      company.marketValue * (1 + marketChange),
      company.baseValue * 0.38,
      company.baseValue * 2.4,
    );
    company.currentIncome = clamp(
      company.currentIncome * (1 + incomeChange),
      company.baseIncome * 0.3,
      company.baseIncome * 2.1,
    );
  });

  game.players.forEach((player) => {
    const sectorBonuses = getRoundSynergies(player);
    const income = player.holdings.reduce((total, company) => {
      const bonus = sectorBonuses.some((synergy) => synergy.sector === company.sector) ? 1.2 : 1;
      return total + company.currentIncome * bonus;
    }, 0);
    player.cash += income;
    payouts.push({ playerId: player.id, amount: income });
    synergies.push({ playerId: player.id, sectors: sectorBonuses });
    player.history.push(getNetWorth(player));
  });

  game.eventPayouts = payouts;
  game.eventSynergies = synergies.find((item) => item.playerId === "player")?.sectors || [];
  game.phase = "market";
  render();
}

function liquidateCompany(companyId) {
  const player = getPlayer();
  const company = player.holdings.find((holding) => holding.id === companyId);
  if (!company || game.phase !== "market" || game.round >= TOTAL_ROUNDS) return;

  const proceeds = company.marketValue * 0.5;
  player.cash += proceeds;
  player.holdings = player.holdings.filter((holding) => holding.id !== companyId);
  company.ownerId = "";
  const historyIndex = player.history.length - 1;
  player.history[historyIndex] = getNetWorth(player);
  showNotification(`${company.name} liquidated for ${money(proceeds)}.`);
  render();
}

function startNextRound() {
  if (game.round >= TOTAL_ROUNDS) {
    finishSeason();
    return;
  }
  game.round += 1;
  prepareRound();
  render();
}

function finishSeason() {
  game.players.forEach((player) => {
    player.loanRepaid = Math.min(player.cash, player.loanBalance);
    player.cash -= player.loanRepaid;
    player.loanBalance -= player.loanRepaid;
  });

  game.finalStandings = game.players
    .map((player) => ({ player, netWorth: getNetWorth(player) }))
    .sort((a, b) => b.netWorth - a.netWorth);

  const playerRank = game.finalStandings.findIndex((entry) => entry.player.id === "player") + 1;
  const playerWorth = getNetWorth(getPlayer());
  const durationSeconds = Math.max(0, Math.round((Date.now() - game.startedAt) / 1000));
  profile.gamesPlayed += 1;
  if (playerRank === 1) profile.wins += 1;
  if (playerWorth > profile.bestNetWorth) profile.bestNetWorth = playerWorth;
  saveProfile();
  game.phase = "results";
  render();
  trackAnalyticsEvent("season_completed", {
    rank: playerRank,
    duration_seconds: durationSeconds,
  });
}

function opponentRow(player, compact = false) {
  const isPlayer = player.id === "player";
  return `<div class="${compact ? "roster-item" : "opponent-row"}">
    <span class="avatar ${isPlayer ? "player" : ""}" aria-hidden="true">${escapeHTML(shortName(player.name))}</span>
    <span class="opponent-info">
      <strong>${escapeHTML(player.name)}${isPlayer ? " · you" : ""}</strong>
      <span>${escapeHTML(player.style)}${player.favoriteSector ? ` · ${escapeHTML(player.favoriteSector)} focus` : ""}</span>
    </span>
    ${compact
      ? `<span class="opponent-style">${player.holdings.length} asset${player.holdings.length === 1 ? "" : "s"}${player.loanBalance ? ` · ${money(player.loanBalance)} debt` : ""}</span>`
      : `<span class="opponent-numbers"><strong>${money(getNetWorth(player))}</strong><span>${money(player.cash)} liquid</span></span>`}
  </div>`;
}

function gameHeader(title, description) {
  const completed = game.round - 1;
  const segments = Array.from({ length: TOTAL_ROUNDS }, (_, index) => {
    const className = index < completed ? "complete" : index === completed ? "current" : "";
    return `<span class="round-segment ${className}"></span>`;
  }).join("");

  return `<section aria-label="Season progress">
    <div class="season-head">
      <div>
        <span class="eyebrow">Round ${String(game.round).padStart(2, "0")} / ${TOTAL_ROUNDS}</span>
        <h1>${title}</h1>
        <p>${description}</p>
      </div>
      <div class="season-cash"><span>YOUR LIQUID CAPITAL</span><strong>${money(getPlayer().cash)}</strong></div>
    </div>
    <div class="round-track" aria-label="Round ${game.round} of ${TOTAL_ROUNDS}">${segments}</div>
    <div class="round-caption"><span>Opening bell</span><span>Final close</span></div>
  </section>`;
}

function renderStart() {
  const bots = [
    { name: "Mara Voss", style: "Aggressive shark" },
    { name: "Kofi Mensah", style: "Value hunter" },
    { name: "Ada Bello", style: "Trend chaser" },
    { name: "Tunde Okafor", style: "Opportunist" },
  ];
  const displayName = escapeHTML(profile.playerName);

  return `<section class="landing">
    <div class="landing-copy">
      <h1>Eight rounds of company auctions.</h1>
      <p>Bid on a changing list of companies, follow sector news, and manage your cash. After eight rounds, the strongest portfolio wins.</p>
      <form class="entry-form" id="start-form">
        <div class="field">
          <label for="player-name">Your name</label>
          <input id="player-name" name="playerName" maxlength="24" autocomplete="nickname" placeholder="Enter a name" value="${displayName}" />
        </div>
        <button class="button button-primary" type="submit">Start game</button>
      </form>
      <p class="micro-note">Free to play · No account · Progress saved in this browser.</p>
      <div class="record-strip">
        <span>SEASONS <strong>${profile.gamesPlayed}</strong></span>
        <span>WINS <strong>${profile.wins}</strong></span>
        <span>PERSONAL BEST <strong>${profile.bestNetWorth ? money(profile.bestNetWorth) : "—"}</strong></span>
      </div>
    </div>

    <aside class="landing-board" aria-label="Starting capital and AI opponents">
      <div class="board-top"><span class="label">SEASON RULES</span><strong>8 ROUNDS</strong></div>
      <div class="capital-display"><span class="label">STARTING CAPITAL</span><strong>₦100m</strong><p>Five investors. Three lots each round.</p></div>
      <div class="opponent-list">
        ${bots.map((bot, index) => `<div class="opponent-row">
          <span class="avatar" aria-hidden="true">${escapeHTML(shortName(bot.name))}</span>
          <span class="opponent-info"><strong>${escapeHTML(bot.name)}</strong><span>${escapeHTML(bot.style)}</span></span>
          <span class="opponent-style">INVESTOR ${String(index + 1).padStart(2, "0")}</span>
        </div>`).join("")}
      </div>
      <div class="game-facts">
        <div class="fact"><strong>08</strong><span>Rounds</span></div>
        <div class="fact"><strong>24</strong><span>Companies</span></div>
        <div class="fact"><strong>+20%</strong><span>Sector synergy</span></div>
      </div>
    </aside>
  </section>

  <section class="rules" aria-labelledby="rules-title">
    <div class="rules-heading"><h2 id="rules-title">Three decisions shape your season.</h2></div>
    <div class="rule-list">
      <article class="rule-card"><span class="rule-number" aria-hidden="true">1</span><div><strong>Bid for a business</strong><p>A lot stays open until every other active investor passes. Passing leaves you out of that lot.</p></div></article>
      <article class="rule-card"><span class="rule-number" aria-hidden="true">2</span><div><strong>Read the market</strong><p>A ₦5m desk lead hints at coming news. Its full impact appears after the round's auctions.</p></div></article>
      <article class="rule-card"><span class="rule-number" aria-hidden="true">3</span><div><strong>Build across sectors</strong><p>Two companies in one sector earn 20% more income. Selling returns half the current estimate.</p></div></article>
    </div>
  </section>
  ${profileMessage ? `<div class="notification" role="status">${escapeHTML(profileMessage)}</div>` : ""}`;
}

function renderLoanPanel() {
  const player = getPlayer();
  const loanAvailable = loanCapacity(player);
  return `<form class="loan-panel panel" id="loan-form">
      <label for="loan-amount">Borrow simulated money</label>
      <p>Interest-free. Enter an amount in ₦ millions, up to ${money(loanAvailable)} this season. AI can borrow for worthwhile bids if cash runs short; repay from cash at season end.</p>
      <div class="loan-balance">Outstanding loan <strong>${money(player.loanBalance)}</strong></div>
      <div class="loan-controls">
        <input id="loan-amount" name="amount" type="number" min="0.5" max="${loanAvailable / 1_000_000}" step="0.5" inputmode="decimal" placeholder="e.g. 25" required ${loanAvailable === 0 ? "disabled" : ""} />
        <button class="button button-secondary" type="submit" ${loanAvailable === 0 ? "disabled" : ""}>Borrow</button>
      </div>
    </form>`;
}

function renderTableSeat(player, auction = null) {
  const isPlayer = player.id === "player";
  const isLeader = auction?.leaderId === player.id;
  const isCurrentTurn = isPlayer && auction?.awaitingPlayer && auction.playerActive;
  const hasPassed = auction
    ? isPlayer ? !auction.playerActive : !auction.activeBotIds.has(player.id) && !isLeader
    : false;
  const state = isLeader ? "LEADING" : isCurrentTurn ? "YOUR TURN" : hasPassed ? "PASSED" : isPlayer ? "YOUR SEAT" : "IN PLAY";
  const seatState = isLeader ? "is-leading" : isCurrentTurn ? "is-turn" : hasPassed ? "is-passed" : "";
  return `<div class="table-seat ${isPlayer ? "is-you" : ""} ${seatState}">
    <span class="avatar ${isPlayer ? "player" : ""}" aria-hidden="true">${escapeHTML(shortName(player.name))}</span>
    <span class="seat-identity"><strong>${escapeHTML(player.name)}${isPlayer ? " · you" : ""}</strong><small>${state}</small></span>
    <span class="seat-cash"><strong>${money(player.cash)}</strong><small>${player.loanBalance ? `${money(player.loanBalance)} debt` : "cash"}</small></span>
  </div>`;
}

function renderLots() {
  return `<div class="table-lot-cards" aria-label="Auction lots">${game.roundLots.map((company, index) => {
    const signals = companySignals(company);
    const owner = company.ownerId ? game.players.find((player) => player.id === company.ownerId)?.name : "";
    return `<article class="table-lot-card">
      <span class="table-lot-index">LOT ${String(index + 1).padStart(2, "0")}</span>
      <span class="table-lot-sector">${escapeHTML(company.sector)}</span>
      <strong>${escapeHTML(company.name)}</strong>
      <span class="table-lot-value">${money(company.marketValue)}</span>
      <div class="table-lot-stats">
        <span><small>Opening bid</small><strong>${money(openingBid(company))}</strong></span>
        <span><small>Income / round</small><strong>${money(company.currentIncome)}</strong></span>
        <span><small>Yield</small><strong>${(signals.incomeYield * 100).toFixed(1)}%</strong></span>
        <span><small>Bid step</small><strong>${money(bidIncrement(company))}</strong></span>
      </div>
      <small>${owner ? `Won by ${escapeHTML(owner)}` : `${escapeHTML(company.risk)} risk · value ${signedPercent(signals.valueChange)} · income ${signedPercent(signals.incomeChange)}`}</small>
    </article>`;
  }).join("")}</div>`;
}

function renderBriefing() {
  const player = getPlayer();
  const rumorPanel = game.rumorBought
    ? `<div class="signal-panel"><div class="signal-result"><span class="signal-icon" aria-hidden="true">!</span><span>TRADE-DESK LEAD<small>${escapeHTML(game.rumorText)}</small></span></div></div>`
    : `<div class="signal-panel">
        <span class="label">OPTIONAL INTELLIGENCE / ${money(RUMOR_COST)}</span>
        <p>Hear a specific lead tied to this round's upcoming news. It hints at the event, but not its exact market impact.</p>
        <button class="button button-secondary" type="button" data-action="buy-rumor" ${player.cash < RUMOR_COST ? "disabled" : ""}>${player.cash < RUMOR_COST ? "Not enough capital" : "Buy a trade-desk lead"}</button>
      </div>`;

  return `<div class="game-shell">
    ${gameHeader("The board is set.", "Compare each company's estimate, opening bid, income, yield, risk, and recent movement before bidding. The next headline stays hidden from every investor.")}
    <div class="market-room-layout">
      <section class="panel market-room-panel">
        <div class="panel-heading"><div><span class="label">Gavel Wars / Live table</span><h2>Take your seat.</h2><p>Four AI investors are joining the table. Any one of them can open the bidding.</p></div><span class="tag">5 SEATS / 3 LOTS</span></div>
        <div class="poker-table lobby-table">
          <div class="table-seat-row table-seat-row--north">
            ${renderTableSeat(game.players[1])}${renderTableSeat(game.players[2])}
          </div>
          <div class="table-seat-row table-seat-row--middle">
            ${renderTableSeat(game.players[3])}
            <div class="table-center lobby-center">
              <span class="table-center-label">ROUND ${String(game.round).padStart(2, "0")} / ASSETS ON THE TABLE</span>
              ${renderLots()}
              <p>Highest bid wins. Passing leaves the table to the remaining investors.</p>
            </div>
            ${renderTableSeat(game.players[4])}
          </div>
          <div class="table-seat-row table-seat-row--south">${renderTableSeat(player)}</div>
        </div>
        <div class="room-actions">
          ${rumorPanel}
          <div class="room-launch">
            <span><small>CAPITAL READY</small><strong>${money(player.cash)}</strong></span>
            <button class="button button-primary" type="button" data-action="enter-auction">Start the auction</button>
          </div>
        </div>
      </section>
      <aside class="market-rail">
        <section class="panel room-info-panel">
          <div class="panel-heading"><div><span class="label">At this table</span><h2>Round ${String(game.round).padStart(2, "0")}</h2></div><span class="tag">LIVE</span></div>
          <div class="room-stat-grid">
            <div><strong>03</strong><span>Lots</span></div>
            <div><strong>05</strong><span>Investors</span></div>
            <div><strong>08</strong><span>Rounds</span></div>
          </div>
          <p class="round-note">Bid within your means, watch the room, and borrow only if you need more capital.</p>
        </section>
        ${renderLoanPanel()}
      </aside>
    </div>
  </div>`;
}

function renderLotSteps() {
  return `<div class="lot-steps" aria-label="Auction lots">${game.roundLots.map((company, index) => {
    const status = index < game.lotIndex ? "done" : index === game.lotIndex ? "active" : "";
    return `<span class="lot-step ${status}">${String(index + 1).padStart(2, "0")} / ${escapeHTML(company.sector)}</span>`;
  }).join("")}</div>`;
}

function renderAuctionContent() {
  const auction = game.auction;
  const company = getCompany(auction.companyId);
  const signals = companySignals(company);
  const leader = game.players.find((player) => player.id === auction.leaderId);
  const bidAmount = nextBidAmount();
  const player = getPlayer();

  if (auction.closed) {
    const isLastLot = game.lotIndex === LOTS_PER_ROUND - 1;
    return `<div class="auction-closed" role="status">
      <h3>Lot closed</h3>
      <p>${escapeHTML(auction.result)}</p>
      <button class="button button-primary" type="button" data-action="next-lot">${isLastLot ? "Reveal the round's news" : "Move to the next lot"}</button>
    </div>`;
  }

  const playerTurn = auction.awaitingPlayer && auction.playerActive;
  const canBid = playerTurn && bidAmount <= player.cash;
  let status = "AI investors are weighing the current price.";
  if (playerTurn && !leader) status = "You have the opening move. Bid or pass.";
  else if (playerTurn && leader) status = `${leader.name} is leading. Your move: raise or pass.`;
  else if (leader?.id === "player") status = "You are leading. Waiting for the other investors.";

  return `<div class="auction-table-view">
    <div class="poker-table live-table">
      <div class="table-seat-row table-seat-row--north">
        ${renderTableSeat(game.players[1], auction)}${renderTableSeat(game.players[2], auction)}
      </div>
      <div class="table-seat-row table-seat-row--middle">
        ${renderTableSeat(game.players[3], auction)}
        <div class="auction-pot">
          <div class="pot-company">
            <span class="company-mark" aria-hidden="true">${escapeHTML(company.ticker)}</span>
            <span><span class="table-center-label">LOT ${String(game.lotIndex + 1).padStart(2, "0")} / ${escapeHTML(company.sector)}</span><strong>${escapeHTML(company.name)}</strong></span>
          </div>
          <div class="pot-stats">
            <div><span>Estimate</span><strong>${money(company.marketValue)}</strong></div>
            <div><span>Income</span><strong>${money(company.currentIncome)}</strong></div>
            <div><span>Yield / round</span><strong>${(signals.incomeYield * 100).toFixed(1)}%</strong></div>
            <div><span>Risk</span><strong class="risk-${company.risk.toLowerCase()}">${escapeHTML(company.risk)}</strong></div>
            <div><span>Value change</span><strong>${signedPercent(signals.valueChange)}</strong></div>
            <div><span>Income change</span><strong>${signedPercent(signals.incomeChange)}</strong></div>
          </div>
          <p class="company-report-note">Shared public report; risk affects news sensitivity. The next headline is unknown to every bidder.</p>
          <div class="pot-current">
            <span>CURRENT BID</span>
            <strong>${auction.currentBid ? money(auction.currentBid) : "No bids yet"}</strong>
            <small>${leader ? `Leading: ${escapeHTML(leader.name)}` : `Opening at ${money(openingBid(company))}`}</small>
          </div>
        </div>
        ${renderTableSeat(game.players[4], auction)}
      </div>
      <div class="table-seat-row table-seat-row--south">${renderTableSeat(player, auction)}</div>
    </div>
    <div class="auction-actionbar">
      <div class="turn-callout"><span>${playerTurn ? "YOUR MOVE" : "TABLE STATUS"}</span><p class="bid-status" aria-live="polite">${escapeHTML(status)}</p></div>
      <div class="bid-controls">
        <button class="button button-primary" type="button" data-action="bid" ${canBid ? "" : "disabled"}>${auction.currentBid ? `Raise to ${money(bidAmount)}` : `Open at ${money(bidAmount)}`}</button>
        <button class="button button-secondary" type="button" data-action="pass" ${playerTurn ? "" : "disabled"}>Pass</button>
      </div>
      <p class="micro-note">Bid step ${money(bidIncrement(company))} · Your cash ${money(player.cash)}</p>
    </div>
  </div>`;
}

function renderAuctionRail() {
  const auction = game.auction;
  return `<section class="panel auction-feed">
    <div class="panel-heading"><div><span class="label">Table feed</span><h2>Recent action</h2></div><span class="tag">${auction.log.length} UPDATES</span></div>
    <ul class="auction-feed-list" aria-label="Recent auction activity">${auction.log.length
      ? auction.log.map((item) => `<li>${escapeHTML(item)}</li>`).join("")
      : "<li>The auctioneer is opening the floor.</li>"}</ul>
  </section>
  ${renderLoanPanel()}`;
}

function renderAuction() {
  return `<div class="game-shell">
    ${gameHeader("The table is live.", "Watch the other investors, follow the bid, and decide when to raise or leave the lot.")}
    ${renderLotSteps()}
    <div class="auction-layout">
      <section class="panel auction-room">
        <div class="panel-heading"><div><span class="label">Market arena / Round ${game.round}</span><h2>Bid for the company.</h2></div><span class="tag">NO REAL MONEY</span></div>
        ${renderAuctionContent()}
      </section>
      <aside class="auction-rail">${renderAuctionRail()}</aside>
    </div>
  </div>`;
}

function payoutFor(playerId) {
  return game.eventPayouts.find((payout) => payout.playerId === playerId)?.amount || 0;
}

function renderHoldings() {
  const player = getPlayer();
  if (!player.holdings.length) {
    return `<div class="empty-holdings">No companies in your portfolio yet. You can still build a position in the next round.</div>`;
  }

  return `<div class="holdings-list">${player.holdings.map((company) => `<div class="holding-row">
    <div><strong>${escapeHTML(company.name)}</strong><small>${escapeHTML(company.sector)} · ${money(company.currentIncome)} / round</small></div>
    <div class="holding-value"><strong>${money(company.marketValue)}</strong><small>current value</small></div>
    ${game.round < TOTAL_ROUNDS
      ? `<button class="button button-danger" type="button" data-action="sell" data-company="${escapeHTML(company.id)}">Liquidate · ${money(company.marketValue * 0.5)}</button>`
      : `<span class="tag">HELD</span>`}
  </div>`).join("")}</div>`;
}

function renderMarket() {
  const event = game.roundEvent;
  const player = getPlayer();
  const playerSynergies = game.eventSynergies;
  const playerBonus = payoutFor(player.id);
  const affected = player.holdings.filter((company) => company.sector === event.sector).length;

  return `<div class="game-shell">
    ${gameHeader("The headlines are in.", "The event has moved company values. Income is paid; decide what to hold before the next round.")}
    <article class="news-card ${event.effect > 0 ? "positive" : "negative"}">
      <div>
        <span class="eyebrow">Breaking news / ${escapeHTML(event.sector)}</span>
        <h2 class="news-headline">${escapeHTML(event.headline)}</h2>
        <p>${escapeHTML(event.detail)} ${affected ? `${affected} of your holdings were directly exposed.` : "You had no direct exposure to this sector."}</p>
      </div>
      <div class="news-impact"><span>Sector market move</span><strong>${event.effect > 0 ? "+" : ""}${Math.round(event.effect * 100)}%</strong></div>
    </article>
    <div class="market-summary">
      <div class="summary-tile"><span>Income collected</span><strong>${money(playerBonus)}</strong></div>
      <div class="summary-tile"><span>Liquid capital</span><strong>${money(player.cash)}</strong></div>
      <div class="summary-tile"><span>Portfolio value</span><strong>${money(player.holdings.reduce((total, company) => total + company.marketValue, 0))}</strong></div>
    </div>
    <div class="market-layout">
      <section class="panel">
        <div class="panel-heading"><div><span class="label">Your portfolio</span><h2>Hold or free up capital.</h2><p>Liquidation returns half of a company's current market value.</p></div><span class="tag">${player.holdings.length} ASSET${player.holdings.length === 1 ? "" : "S"}</span></div>
        ${renderHoldings()}
      </section>
      <aside class="panel">
        <div class="panel-heading"><div><span class="label">Portfolio effects</span><h2>This round</h2></div></div>
        <div class="signal-result"><span class="signal-icon" aria-hidden="true">₦</span><span>${money(playerBonus)} income collected<small>Paid into your liquid capital after the news moved.</small></span></div>
        <div class="synergy-list">${playerSynergies.length
          ? playerSynergies.map((synergy) => `<div class="synergy-chip">${escapeHTML(synergy.sector)} <span>${synergy.count} companies · +20% income</span></div>`).join("")
          : `<div class="round-note">Own two companies in the same sector to earn a 20% income bonus there.</div>`}</div>
        <p class="round-note">Each company's value and future income now reflect its sector's news and risk level.</p>
      </aside>
    </div>
    <div class="market-actions">
      <p class="round-note">${game.round < TOTAL_ROUNDS ? `Round ${game.round} is settled. The next auction opens with fresh companies.` : "All eight rounds are settled. Check the final market standings."}</p>
      <button class="button button-primary" type="button" data-action="next-round">${game.round < TOTAL_ROUNDS ? `Continue to round ${game.round + 1}` : "Close the season"}</button>
    </div>
  </div>`;
}

function chartPath(history, maxValue, width, height, padding) {
  const graphWidth = width - padding * 2;
  const graphHeight = height - padding * 2;
  return history.map((value, index) => {
    const x = padding + graphWidth * (index / (TOTAL_ROUNDS));
    const y = height - padding - (value / maxValue) * graphHeight;
    return `${index === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }).join(" ");
}

function renderChart() {
  const width = 900;
  const height = 280;
  const padding = 34;
  const maximum = Math.max(...game.players.flatMap((player) => player.history), STARTING_CASH) * 1.12;
  const grid = [0, 1, 2, 3].map((line) => {
    const y = padding + (height - padding * 2) * (line / 3);
    const value = maximum * (1 - line / 3);
    return `<line class="chart-grid" x1="${padding}" y1="${y}" x2="${width - padding}" y2="${y}" /><text class="chart-axis" x="0" y="${y + 3}">${money(value)}</text>`;
  }).join("");
  const xLabels = Array.from({ length: TOTAL_ROUNDS + 1 }, (_, index) => {
    const x = padding + (width - padding * 2) * (index / TOTAL_ROUNDS);
    return `<text class="chart-axis" text-anchor="middle" x="${x}" y="${height - 4}">${index === 0 ? "START" : `R${index}`}</text>`;
  }).join("");
  const series = game.players.map((player, index) => {
    const color = CHART_COLORS[index];
    const dots = player.history.map((value, point) => {
      const x = padding + (width - padding * 2) * (point / TOTAL_ROUNDS);
      const y = height - padding - (value / maximum) * (height - padding * 2);
      return `<circle class="chart-dot" cx="${x}" cy="${y}" r="4" fill="${color}" />`;
    }).join("");
    return `<path class="chart-line" d="${chartPath(player.history, maximum, width, height, padding)}" stroke="${color}" />${dots}`;
  }).join("");

  return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="Net worth across the starting balance and all eight rounds">
    ${grid}${xLabels}${series}
  </svg>
  <div class="chart-legend">${game.players.map((player, index) => `<span class="legend-item"><span class="legend-dot" style="background:${CHART_COLORS[index]}"></span>${escapeHTML(player.name)}</span>`).join("")}</div>`;
}

function renderResults() {
  const player = getPlayer();
  const playerRank = game.finalStandings.findIndex((entry) => entry.player.id === player.id) + 1;
  const playerWorth = getNetWorth(player);
  const winner = game.finalStandings[0].player;
  const maximumWorth = Math.max(...game.finalStandings.map((entry) => entry.netWorth));
  const title = playerRank === 1 ? "The market is yours." : `${escapeHTML(winner.name)} takes the lead.`;
  const message = playerRank === 1
    ? `You finished ahead of four AI investors with ${money(playerWorth)} in net worth.`
    : `You placed ${playerRank}${playerRank === 2 ? "nd" : playerRank === 3 ? "rd" : "th"} with ${money(playerWorth)}. The next season is a clean slate.`;

  return `<div class="game-shell">
    ${gameHeader("Season complete.", "Eight rounds of auctions, company news, and portfolio decisions are in the books.")}
    <section class="results-hero">
      <div><span class="eyebrow">Final standing / ${playerRank} of 5</span><h1>${title}</h1><p>${message}</p></div>
      <div class="final-worth"><span>FINAL NET WORTH</span><strong>${money(playerWorth)}</strong></div>
    </section>
    <section class="panel chart-panel">
      <div class="panel-heading"><div><span class="label">Market performance</span><h2>The season, round by round.</h2><p>Cash and company values combine into your net worth.</p></div></div>
      ${renderChart()}
    </section>
    <section class="panel">
      <div class="panel-heading"><div><span class="label">The final board</span><h2>Portfolio standings.</h2></div><span class="tag">LOCAL SEASON</span></div>
      <div class="standings">${game.finalStandings.map((entry, index) => `<div class="standing-row ${entry.player.id === "player" ? "is-player" : ""}">
        <span class="standing-place">${String(index + 1).padStart(2, "0")}</span>
        <span class="standing-name"><strong>${escapeHTML(entry.player.name)}${entry.player.id === "player" ? " · you" : ""}</strong><small>${entry.player.holdings.length} companies · ${money(entry.player.cash)} cash${entry.player.loanBalance ? ` · ${money(entry.player.loanBalance)} debt` : ""}</small></span>
        <span class="standing-bar" aria-hidden="true"><span style="width:${Math.max(6, (entry.netWorth / maximumWorth) * 100)}%"></span></span>
        <span class="standing-worth">${money(entry.netWorth)}</span>
      </div>`).join("")}</div>
    </section>
    <div class="results-actions">
      <p>Loan repaid ${money(player.loanRepaid)} · outstanding ${money(player.loanBalance)}. Personal best ${money(profile.bestNetWorth)} · ${profile.gamesPlayed} season${profile.gamesPlayed === 1 ? "" : "s"} played · saved on this device</p>
      <button class="button button-primary" type="button" data-action="replay">Play another season</button>
    </div>
  </div>`;
}

function showNotification(message) {
  window.clearTimeout(notificationTimer);
  const previous = document.querySelector(".notification");
  if (previous) previous.remove();
  const notice = document.createElement("div");
  notice.className = "notification";
  notice.setAttribute("role", "status");
  notice.textContent = message;
  document.body.append(notice);
  notificationTimer = window.setTimeout(() => notice.remove(), 3200);
}

function render() {
  updateTopbar();
  if (!game) {
    app.innerHTML = renderStart();
    return;
  }

  const screens = {
    briefing: renderBriefing,
    auction: renderAuction,
    market: renderMarket,
    results: renderResults,
  };
  app.innerHTML = screens[game.phase]();
}

app.addEventListener("submit", (event) => {
  if (event.target.id === "loan-form") {
    event.preventDefault();
    const amount = Number(new FormData(event.target).get("amount")) * 1_000_000;
    borrowMoney(amount);
    return;
  }
  if (event.target.id !== "start-form") return;
  event.preventDefault();
  const name = new FormData(event.target).get("playerName") || "";
  startGame(String(name));
});

app.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button || button.disabled) return;

  const { action, company } = button.dataset;
  if (action === "buy-rumor") buyRumor();
  if (action === "enter-auction") startAuction();
  if (action === "bid") playerBid();
  if (action === "pass") playerPass();
  if (action === "next-lot") advanceLot();
  if (action === "next-round") startNextRound();
  if (action === "sell") liquidateCompany(company);
  if (action === "replay") {
    game = null;
    render();
    document.querySelector("#player-name")?.focus();
  }
});

applyTheme(getInitialTheme());
themeToggle.addEventListener("click", () => {
  const nextTheme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme, true);
});

render();
