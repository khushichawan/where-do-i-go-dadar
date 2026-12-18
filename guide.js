'use strict';
const chapters = [
  [
    "know",
    "Understand",
    "Getting to Know Dadar"
  ],
  [
    "move",
    "Move",
    "Finding Your Way"
  ],
  [
    "read",
    "Read",
    "Reading the Station"
  ],
  [
    "ask",
    "Ask",
    "Finding Answers"
  ],
  [
    "recover",
    "Recover",
    "Finding Your Way Again"
  ]
];
const questions = [
  [
    "station",
    0,
    4,
    "What is this place?",
    "Two railways meet at Dadar.",
    "transfer exchange two stations",
    "<p>Central Railway and Western Railway each run one half of Dadar. Footbridges connect the two halves. You can arrive on one line, walk across and leave on the other. Long-distance trains use both halves.</p>",
    "First find out which railway you need.",
    [
      "which-railway",
      "bridge"
    ]
  ],
  [
    "which-railway",
    0,
    5,
    "Central or Western?",
    "Check the code on your ticket and the platform number.",
    "DDR DR 9A railway line platforms ticket which half local express Churchgate CSMT",
    "<div class='line-grid'><div class='line-card western'><span>WESTERN RAILWAY</span><strong>DDR</strong><small>Platforms 1–7 · Churchgate, Borivali, Virar, Dahanu Road</small></div><div class='line-card central'><span>CENTRAL RAILWAY</span><strong>DR</strong><small>Platforms 8–14, including 9A · CSMT, Thane, Kalyan, Kasara, Khopoli</small></div></div><p>The guidebook uses the numbering introduced after Central and Western stopped having duplicate platform numbers. Check the board if you hear an unfamiliar platform number.</p>",
    "Match your ticket code to the railway, then confirm the platform at the station.",
    [
      "platform",
      "east-west"
    ]
  ],
  [
    "east-west",
    0,
    6,
    "What do East and West mean?",
    "East and West refer to the streets on either side of the tracks.",
    "neighborhood landmark Tilak Bridge Dadar West Dadar East exit metro Kabutar Khana Swaminarayan Shivaji Park",
    "<p>Western Railway opens towards Dadar West along Senapati Bapat Marg. Central Railway opens towards Dadar East along Lakhamsi Nappu Road. Tilak Bridge is a road bridge that spans both sides.</p><ul><li><b>West</b> · Kabutar Khana, Shivaji Park, Dadar Metro.</li><li><b>East</b> · Swaminarayan Temple, Dadar TT.</li></ul>",
    "Pick your street side before you climb the bridge.",
    [
      "exit",
      "map"
    ]
  ],
  [
    "before-moving",
    0,
    7,
    "What should I check before I move?",
    "Know your railway, direction, train type and exit side.",
    "before you move plan checklist",
    "<ol><li>Check whether you need Western or Central Railway.</li><li>Check the direction and next stop.</li><li>Check whether a fast or slow train serves your stop.</li><li>Check which side to exit if you’re leaving the station.</li><li>If you’re unsure, step aside and check again.</li></ol>",
    "Use platform boards, bridge signs, announcements or railway staff to confirm.",
    [
      "route",
      "direction"
    ]
  ],
  [
    "platform",
    1,
    8,
    "Which platform do I need?",
    "Find your train on the indicator, then read the platform number.",
    "departure destination indicator board 09:14 12 coaches 15 minutes train platform number decode 9A",
    "<p>Look first for your destination. Then match the time and fast or slow service. Look next to or above the line for the platform number. Here’s a sample local-train display.</p><div class='mock-board'><span><b>09:14</b><small>Time</small></span><span><b>DEST</b><small>Destination</small></span><span><b>F</b><small>Fast</small></span><span><b>12</b><small>Coaches</small></span><span><b>4</b><small>Minutes</small></span></div><p><b>F</b> means fast and <b>S</b> means slow. This sample shows a 12-coach fast train expected in four minutes. Look for current announcements when a platform changes.</p>",
    "Find your destination first, then confirm the platform.",
    [
      "direction",
      "board-check"
    ]
  ],
  [
    "direction",
    1,
    9,
    "Which way is my train going?",
    "Use the next stop to check your direction.",
    "north south next stop matunga road prabhadevi parel churchgate CSMT suburbs city fast slow",
    "<p>For all-stops local trains from Dadar, the next stops are:</p><ul><li><b>Western northbound</b> · Matunga Road, towards Borivali, Virar and Dahanu Road.</li><li><b>Western southbound</b> · Prabhadevi, towards Churchgate.</li><li><b>Central northbound</b> · Matunga, towards Thane, Kalyan, Kasara and Khopoli.</li><li><b>Central southbound</b> · Parel, towards CSMT.</li></ul><p>Fast services skip some stations. Check that your specific train stops where you need it to.</p>",
    "Match the train’s direction and stopping pattern to your destination.",
    [
      "platform",
      "board-check"
    ]
  ],
  [
    "board-check",
    1,
    10,
    "What should I check before I board?",
    "Confirm destination, fast or slow, platform and the train itself.",
    "boarding 10A 9A changed coaches platform renumbering",
    "<ol><li>Read the destination on the indicator.</li><li>Check whether fast or slow is right for your stop.</li><li>Check the platform board overhead.</li><li>Check the train itself. Some Western trains display destination, service and coach count on the side.</li></ol><p>Platform numbers and allocations can change. For example, Central platform 10 became 9A and 10A became 10 in November 2024.</p>",
    "Follow the platform board and announcements on the day.",
    [
      "platform",
      "sources"
    ]
  ],
  [
    "mix-ups",
    1,
    11,
    "What are the common Central and Western mix-ups?",
    "DDR is Western. DR is Central.",
    "old number express same name outstation tickets opposite confusion",
    "<ul><li>Both sides are called Dadar. Look for DDR or DR on your ticket.</li><li>Both sides handle long-distance trains. Ask for the train or platform number.</li><li>Old platform numbers still circulate. Check today’s board.</li><li>Central and Western are railway names. East and West refer to the neighbourhood sides.</li></ul>",
    "Confirm the ticket code and platform together.",
    [
      "which-railway",
      "exit"
    ]
  ],
  [
    "exit",
    1,
    12,
    "Which exit should I take?",
    "Shivaji Park and Dadar Metro are on the West side. Swaminarayan Temple and Dadar TT are on the East side.",
    "Shivaji Park metro exit Kabutar Khana market West East Dadar TT Swaminarayan Temple street",
    "<div class='line-grid'><div class='line-card western'><span>WESTERN SIDE</span><strong>Dadar West</strong><small>Shivaji Park, Kabutar Khana and Dadar Metro · Senapati Bapat Marg</small></div><div class='line-card central'><span>CENTRAL SIDE</span><strong>Dadar East</strong><small>Swaminarayan Temple and Dadar TT · Lakhamsi Nappu Road</small></div></div><p>Follow the bridge or street exit sign that names your side. If you’re meeting someone, agree on a landmark.</p>",
    "Choose East or West before you cross.",
    [
      "map",
      "bridge"
    ]
  ],
  [
    "bridge",
    1,
    13,
    "How do I get to the other side?",
    "Read the sign at the stairs, then use a footbridge that reaches your destination.",
    "foot overbridge FOB skywalk transfer stairs middle south crossing lift accessibility",
    "<p>The guidebook map shows the middle footbridge linking both railways, a skywalk landing near Western platform 1, and a Western south bridge linking platforms 1, 2, 3 and 5 with the east skywalk.</p><p>Different stairs reach different platforms. During work, follow temporary signs. If you need a step-free route, ask staff which lifts or ramps are open.</p>",
    "Before climbing, read the sign for both the platform and street side you need.",
    [
      "map",
      "lost"
    ]
  ],
  [
    "signs",
    2,
    14,
    "How do I read the signs?",
    "Look for the sign that answers your question.",
    "directional signage way-out facility pictogram toilet ticket counter platform sign",
    "<ul><li><b>Station name</b> · Where am I?</li><li><b>Platform number</b> · Which platform am I on?</li><li><b>Train indicator</b> · Which train is next?</li><li><b>Directional sign</b> · Which way to the platform, bridge or exit?</li><li><b>Way-out sign</b> · Which way to the street?</li><li><b>Facility icon</b> · Where are tickets, toilets, lifts or police?</li></ul>",
    "Start with your question, then look for that type of sign.",
    [
      "sign-language",
      "scan"
    ]
  ],
  [
    "sign-language",
    2,
    15,
    "What do the colours and languages on signs mean?",
    "Look for blue direction signs and yellow lettering for the way out.",
    "marathi hindi english colors colours caution emergency green red signs way out",
    "<p>The guidebook describes the railway sign standard in Maharashtra. It puts Marathi first, then Hindi, then English. Directions and identification are dark blue with white text. Way-out signs are dark blue with yellow text. Emergency exits are green, caution signs yellow with black, safety and security signs red, and facility and office signs orange.</p><p>One arrow can group several destinations, with the way out at the bottom. Older station signs may look different.</p>",
    "Check the arrow and destination text as well as the colour.",
    [
      "signs",
      "scan"
    ]
  ],
  [
    "too-many",
    2,
    16,
    "What if there are too many signs?",
    "Find the one piece of information that answers your question.",
    "advertisements clutter overload signs competition crowd",
    "<p>Railway signs share space with advertisements, vendors, screens and crowds. The research found passengers often scan, pause at clusters, or look between a sign, a person and their phone.</p><p>Step to the side and decide what you need before reading. For boarding, look for the platform, destination and fast or slow service.</p>",
    "Give yourself a moment to look from outside the flow of the crowd.",
    [
      "scan",
      "sources"
    ]
  ],
  [
    "scan",
    2,
    17,
    "How do I cut through the noise?",
    "Scan for platform, destination and fast or slow.",
    "noise scanning filtering quick check",
    "<ol><li>Look for the railway’s sign style.</li><li>Scan the top lines until one matches your question.</li><li>Step aside if you need time to read.</li><li>Confirm with the indicator, a staff member, or the official app.</li></ol>",
    "Read the details you need for your next decision.",
    [
      "platform",
      "sources"
    ]
  ],
  [
    "sources",
    3,
    18,
    "Who can I ask if I’m still unsure?",
    "Check two sources and make one of them official.",
    "who can I ask confirmation source ladder crowd people railway staff official app",
    "<ul><li><b>Signs and indicators</b> show platforms, destinations and exits.</li><li><b>Announcements</b> report last-minute changes.</li><li><b>Railway staff</b> can help with directions, train stops and conflicting information.</li><li><b>Phone apps</b> can show train updates and tickets.</li><li><b>Other passengers and landmarks</b> can help you get your bearings. A moving crowd may be going to a different train.</li></ul>",
    "If sources disagree, check the current board and ask railway staff.",
    [
      "staff",
      "apps"
    ]
  ],
  [
    "apps",
    3,
    19,
    "Which official apps can help?",
    "Use RailOne for railway tickets and services.",
    "phone official apps RailOne UTS NTES train status live PNR Mumbai One map",
    "<ul><li><b>RailOne</b> · Local and long-distance tickets, platform tickets, train and PNR enquiries and RailMadad.</li><li><b><a href='https://enquiry.indianrail.gov.in/mntes/'>NTES</a></b> · Running status, live station information and schedules. Especially helpful for long-distance trains.</li><li><b><a href='https://play.google.com/store/apps/details?id=com.mmrda'>Mumbai One</a></b> · A separate Mumbai transit app for metro, buses and monorail.</li></ul><p>Street maps are useful outside the station. Inside, station signs and staff can help you find a specific staircase or platform.</p>",
    "Check the station indicator for your boarding platform.",
    [
      "platform",
      "sources"
    ]
  ],
  [
    "staff",
    3,
    20,
    "Where can I find help?",
    "Look for station staff, railway police or the RPF.",
    "help security RPF GRP station lost property bag harassment unwell child theft report 1512 139 1098 police",
    "<ul><li><b>Railway staff</b> at ticket or enquiry counters and the Station Master can help with train or platform questions.</li><li><b>Railway Police (GRP)</b> help with theft, harassment and lost belongings. The guidebook locates the Dadar police station above platform 12. Ask staff for current access.</li><li><b>Railway Protection Force (RPF)</b> looks after railway security.</li></ul><p>For lost property, tell the police and ask the Station Master. If you find a child alone, alert station staff or call the child helpline.</p>",
    "Use Quick help for tap-to-call numbers.",
    [
      "help",
      "lost"
    ]
  ],
  [
    "lost",
    4,
    21,
    "I’m lost. Now what?",
    "Step aside. Find a platform number. Check before moving.",
    "lost on bridge separated crowd panic recover find my way again landmark",
    "<ol><li>Step out of the flow to a wall or pillar where you can pause.</li><li>Find a platform number to identify your railway half.</li><li>Pick a landmark, such as a bridge, staircase or stall.</li><li>Look for the sign with your platform or exit.</li><li>Check the indicator or official app and ask a staff member if you’re unsure.</li><li>Confirm the platform, destination and service before moving.</li></ol><p>If you’re separated from someone, use a fixed meeting landmark if you have one. For help, speak with railway staff or use Quick help.</p>",
    "Checking again is part of finding your way.",
    [
      "map",
      "help"
    ]
  ],
  [
    "station-map",
    4,
    22,
    "Can I see the whole station?",
    "Use the map to picture both railway halves and the bridges.",
    "visual guide map entire Dadar room layout platform visual station landmark",
    "<p>The guidebook map shows the Western and Central sides, Tilak Bridge, the middle bridge, the skywalk and street landmarks. Dadar Metro is a separate station on the West side.</p><a class='button' href='#map'>View station map</a>",
    "The map is schematic. Follow signs on the ground for the route that’s open.",
    [
      "exit",
      "bridge"
    ]
  ],
  [
    "quick-help",
    4,
    24,
    "Who should I call for quick help?",
    "Choose the service that fits the situation.",
    "phone emergency police ambulance security child lost bag number call contact 112 139 1512 1098",
    "<p>Quick help has six tap-to-call contacts for general emergencies, railway support, Mumbai Railway Police, the Dadar police and RPF posts, and the child helpline.</p><a class='button' href='#help'>Open Quick help</a>",
    "For on-site assistance, alert railway staff as well.",
    [
      "staff",
      "route"
    ]
  ]
].map(([id,chapter,page,title,lead,keywords,body,note,related]) => ({id,chapter,page,title,lead,keywords,body,note,related}));
const contacts = [
  [
    "112",
    "112",
    "General emergency",
    "Police, fire, rescue or medical emergency.",
    "https://www.india.gov.in/directory/helpline"
  ],
  [
    "139",
    "139",
    "RailMadad",
    "Railway assistance and complaints. Press 1 for security or medical help.",
    "https://scor.indianrailways.gov.in/offerings/schemes-and-services/preview/854"
  ],
  [
    "1512",
    "1512",
    "Mumbai Railway Police",
    "Railway police assistance, including theft, harassment or lost items.",
    "https://mumbairlypolice.gov.in/"
  ],
  [
    "1098",
    "1098",
    "Child helpline",
    "Help for a child who is alone or in crisis.",
    "https://www.pib.gov.in/Pressreleaseshare.aspx?PRID=1933794&lang=2&reg=48"
  ],
  [
    "022 2418 0694",
    "+912224180694",
    "Dadar Railway Police",
    "Direct line to the Dadar railway police station.",
    "https://mumbairlypolice.gov.in/police-station/dadar-railway-police-station"
  ],
  [
    "90044 10706",
    "+919004410706",
    "Dadar RPF · Central Railway",
    "Direct line to the Dadar Railway Protection Force post.",
    "https://cr.indianrailways.gov.in/ministry/our-department/preview/217"
  ]
];
