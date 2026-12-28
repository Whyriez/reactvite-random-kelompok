export default {
  locale: "en-US",
  titles: {
    "/": "Random Team Generator and Name Picker",
    "/admin": "Manage Participants",
    "/riwayat": "Result History"
  },
  description: "Create balanced random teams, choose leaders, spin a prize wheel, set up 1-on-1 matches, or shuffle a list. Import names and download results without an account.",

  skip: "Skip to content",
  navigation: "Main navigation",
  language: "Language",
  generator: "Generator",
  participants: "Participants",
  history: "History",
  guide: "Help",
  privacy: "Privacy",
  light: "Light mode",
  dark: "Dark mode",
  ad: "Advertisement",
  storageError: "Browser storage is unavailable. Download a copy of any important data before closing this page.",
  dismiss: "Dismiss message",
  close: "Close",
  cancel: "Cancel",
  save: "Save",
  remove: "Delete",
  edit: "Edit",

  guideContent: [
    [
      "1. Add participants",
      "Type one name per line, paste a column from a spreadsheet, or import a TXT or CSV file. For CSV files, use a “Name” column or put names in the first column."
    ],
    [
      "2. Choose a tool",
      "Team Maker splits people into balanced teams. Spin the Wheel picks a winner. 1-on-1 Matches pairs opponents at random. Shuffle List sets a random order for presentations or turns."
    ],
    [
      "3. Save and share",
      "Copy results into a chat, download a PNG or CSV file, or print them. History shows your last 20 results in this browser."
    ],
    [
      "Using the same list again?",
      "On the Participants page, save a copy under your class or team name. Switch off anyone who is absent to leave them out of the draw."
    ]
  ],

  privacyContent: [
    [
      "Data in your browser",
      "AcakTim processes names and results on this device. Your current list, saved lists, history, language, and theme are stored in this browser. They do not sync across devices."
    ],
    [
      "Shared devices",
      "Others using this browser profile can see your data. When you finish, delete your current list and saved copies under Participants, then clear History. Clearing site data in your browser also removes everything."
    ]
  ],
  adsHeading: "Advertising",
  adsNote: "When ads are enabled, ad providers may use cookies and process device information to serve ads and measure performance. Learn ",
  google: "how Google uses this information",

  hero: "Team",
  heroAccent: "Randomizer",
  tagline: "Make teams, draw names, and shuffle lists in one click.",
  chooseMode: "Choose a tool",
  modes: {
    "teams": "Team Maker",
    "picker": "Spin the Wheel",
    "versus": "1-on-1 Matches",
    "order": "Shuffle List"
  },
  missingOne: "Enter at least one name.",
  missingTwo: "Enter at least two names.",
  emptyTitle: "Results",
  emptyHint: "Your results will appear here after you run the generator.",

  faqTitle: "Frequently asked questions",
  faq: [
    [
      "How do I make balanced teams?",
      "Choose the number of teams or the maximum team size. AcakTim shuffles the names and assigns one person to each team in turn. For example, 14 people split into 4 teams of 4, 4, 3, and 3. If you enable team leaders, the first person on each team is the leader."
    ],
    [
      "Can I use a list from Excel?",
      "Copy one column of names without its header and paste it into Participants. You can also save your spreadsheet as a CSV file and choose Import file. Use “Name” as the column header."
    ],
    [
      "What if someone is absent?",
      "Go to Participants and switch off anyone who is absent. They will be left out until you switch them back on. Save a copy of each list if you manage multiple classes."
    ],
    [
      "How do I share results?",
      "Use Copy to share text in a chat, PNG for an image, or CSV for a spreadsheet. Choose Print to save a PDF through your browser. You can also find recent results in History on this browser."
    ]
  ],

  listTitle: "Participants",
  sample: "Try sample",
  sampleConfirm: "Use sample names?",
  clearConfirm: "Clear active participants?",
  clear: "Clear",
  clearActive: "Clear active participants",
  sampleMessage: (n, total) => `Replace ${n} active ${n === 1 ? "name" : "names"} with ${total} sample names?`,
  clearMessage: n => `This will remove ${n} active ${n === 1 ? "name" : "names"} from the current list.`,
  namesLabel: "Participant names, one per line",
  namesPlaceholder: "Type or paste one name per line…",
  duplicates: n => `${n} duplicate ${n === 1 ? "name" : "names"}`,
  removeDuplicates: "Remove duplicates",
  inactiveLink: n => `${n} inactive · Manage participants`,

  settings: "Settings",
  splitBy: "Split by",
  groupCount: "Number of teams",
  groupSize: "Team size",
  maxSize: "Maximum team size",
  minus: "Decrease",
  plus: "Increase",
  selectLeaders: "Pick leaders at random",
  summary: (count, low, high) => `${count} ${count === 1 ? "team" : "teams"} · ${low === high ? low : low + "–" + high} ${high === 1 ? "person" : "people"} per team`,
  invalidCount: "Invalid number of teams.",
  pairHeading: "Match opponents",
  orderHeading: "Set a random order",
  pairHint: "Each person gets one opponent. If there’s an odd number of players, one person advances without a match.",
  orderHint: "Put everyone in a random order. Use it to decide who presents first or whose turn comes next.",
  pairs: (n, odd) => `${n} ${n === 1 ? "match" : "matches"}${odd ? " · 1 bye" : ""}`,
  turns: n => `${n} ${n === 1 ? "turn" : "turns"}`,
  makeTeams: "Generate Teams",
  makePairs: "Create Matches",
  shuffle: "Shuffle Names",

  restart: "Reset",
  spinning: "Spinning…",
  winner: "Winner",
  ready: n => `${n} ${n === 1 ? "participant" : "participants"} ready`,
  wheelEmpty: "Add names and spin the wheel",
  noRepeat: "No repeat winners",
  drawAgain: "Start Over",
  spin: "Spin Wheel",
  spinBusy: "Spinning…",

  chooseFile: "Choose a CSV or TXT file",
  fileType: "Choose a CSV or TXT file.",
  fileSize: "This file exceeds 2 MB.",
  fileQuotes: "The CSV file has unmatched quotation marks.",
  emptyFile: "No names found in this file.",
  readError: "Unable to read this file.",
  imported: n => `Added ${n} ${n === 1 ? "name" : "names"}.`,
  importHint: "Add names from a CSV or TXT file",
  importBusy: "Importing…",
  importFile: "Import file",

  myLists: "My lists",
  openList: "Open list",
  saveList: "Save list",
  saved: "List saved in this browser.",
  listName: "List name",
  listExample: "For example, Class 11A",
  nameTaken: "That name is already in use. Choose another one.",
  copyHint: n => `This copy includes ${n} ${n === 1 ? "participant" : "participants"}, including anyone who is inactive. Later edits only affect the current list.`,
  opened: title => `Opened “${title}”.`,
  openConfirm: title => `Open “${title}”?`,
  openMessage: "This replaces your current list. Saved copies will still be available.",
  deleteList: "Delete saved list?",
  deleteListMessage: title => `The saved copy of “${title}” will be deleted. Your current list will stay the same.`,
  savedLists: "Saved lists",
  noLists: "No saved lists yet. Add names and save a list on the Participants page.",
  count: n => `${n} ${n === 1 ? "participant" : "participants"}`,

  manage: "Manage",
  manageHint: "Manage attendance and save lists for next time.",
  toGenerator: "Go to generator",
  addParticipants: "Add participants",
  added: n => `Added ${n} ${n === 1 ? "participant" : "participants"}.`,
  newNames: "New participant names",
  add: "Add",
  listHint: "Save a copy of the current list to switch between classes or teams in this browser.",
  currentList: "Current list",
  activeCount: (n, total) => `${n} / ${total} active`,
  searchParticipants: "Search participants",
  search: "Search…",
  status: "Participant status",
  all: "All",
  active: "Active",
  inactive: "Inactive",
  dupHint: n => `${n} duplicate ${n === 1 ? "name" : "names"}. Edit names to tell people apart.`,
  attendance: "Attendance for",
  noMatch: "No matches",
  noParticipants: "No participants yet",
  resetSearch: "Clear search",
  addHint: "Add names or import a CSV or TXT file.",
  deactivate: "Deactivate all",
  activate: "Activate all",
  clearAll: "Clear all",
  editName: "Edit participant name",
  participantName: "Participant name",
  deleteParticipant: "Remove participant?",
  clearWorking: "Clear the current list?",
  removeMessage: name => `“${name}” will be removed from the current list.`,
  clearWorkingMessage: n => `This will remove ${n} ${n === 1 ? "participant" : "participants"}. Your saved lists and history will still be available.`,
  rosterHeaders: [
    "Name",
    "Status"
  ],
  rosterFile: "acaktim-participants.csv",

  historyHeading: [
    "Result",
    "History"
  ],
  historyHint: "Your last 20 results are saved in this browser.",
  clearHistory: "Clear history",
  clearHistoryConfirm: "Clear history?",
  deleteResult: "Delete result?",
  deleteResultMessage: "This result will be removed from your history.",
  clearHistoryMessage: "This will delete all results in this browser. Your participant lists will be kept.",
  emptyHistory: "No results yet",
  historyHelp: "Your results will appear here after you use the generator.",
  openGenerator: "Open generator",
  selected: n => `${n} selected`,
  deleteEntry: mode => `Delete ${mode} result`,

  groupTitle: n => `Team ${n}`,
  matchTitle: n => `Match ${n}`,
  bye: "Bye",
  winners: n => n === 1 ? "Winner" : "Winners",
  order: "Order",
  people: n => `${n} ${n === 1 ? "person" : "people"}`,
  leader: "Leader",
  noName: "No matching names.",
  presentation: "Presentation mode",
  searchResults: "Search results by name",
  searchName: "Search names…",
  smaller: "Decrease text size",
  bigger: "Increase text size",
  copied: "Results copied.",
  imageError: "Couldn’t create the image. Try CSV or Print for long lists.",
  results: "Results",
  drawResults: "Draw Results",
  again: "Shuffle again",
  copy: "Copy",
  processing: "Saving…",
  print: "Print",
  copyTitle: "Copy results",
  copyHintManual: "Your browser has limited clipboard access. Copy the text below manually.",
  resultText: "Result text",
  resultHeaders: [
    "Section",
    "Number",
    "Name",
    "Role"
  ],
  resultFile: "acaktim-results",
};
