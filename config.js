// On the Way: scrolling map story.
// Same idea as the Seoul story: edit this file, not script.js.
// Each chapter = one card + one map view. Fields you can use per chapter:
//   id, alignment ('left' | 'center' | 'right' | 'full'), title, kicker,
//   description / description1 / description2 (HTML allowed), quote {text, cite},
//   image / image1 / image2 (+ alt, caption), video (+ poster, videoLabel), stats, list (+ listTitle),
//   ordered (+ orderedTitle), chain (+ chainTitle), note, refs, links,
//   camera: location {center, zoom, pitch, bearing}  or  bounds [[w,s],[e,n]] (+ pitch, bearing),
//   orbit: degrees the map slowly turns after arriving (try 20 to 40),
//   draw: a route id to draw in with a moving dot, routes: route ids to show without animation,
//   say (text for screen readers), onChapterEnter / onChapterExit: [{ layer, opacity }]
var config = {
    style: 'mapbox://styles/mapbox/light-v11',
    // Public token (starts with "pk."). In Mapbox, restrict it to https://kangy066.github.io
    accessToken: 'pk.eyJ1Ijoia2FuZ3kwNjYiLCJhIjoiY214Mm80cnhuMW90YTJ4bjFkaXUxb2h6ZSJ9.3JkRc90DZxSWcS21KEVZTg',
    projection: 'mercator',
    inset: true,
    theme: 'light',
    use3dTerrain: false,
    buildings3d: true,

    title: 'On the Way',
    subtitle: 'Everyday mobility with paratransit users in New York City',
    byline: 'By Yeon-Joo Kang, Public and Urban Policy, The New School. Ethnographic Field Methods (GSOC 5006), Professor Terry Williams.',
    para1: 'Scroll to follow the project across the city: New York and its stairs, the organizations I met, a social worker’s account, three rides with two riders, a parade, and what the rides taught me about how we know. Along the way: waiting and uncertainty.',
    para2: 'Notes are paraphrased and riders go by initials. Ride stops are shown by neighborhood; the social worker’s case is shown only by borough.',

    footer: 'Sources: MTA New York City Transit; NYC Mayor’s Office for People with Disabilities, Accessible NYC (2025); New York Lawyers for the Public Interest (NYLPI); interview with BCID, 9/30/2026; interview with a social worker; three go-along rides with two riders. Literature listed in the last chapter. Field notes and photos by the author.',

    // Places. Coordinates are [lng, lat] and approximate.
    places: [
        { name: 'NYLPI',                      kind: 'org',     address: '151 West 30th Street, Manhattan',  coords: [-73.9930, 40.7490] },
        { name: 'BCID',                       kind: 'org',     address: '25 Elm Place, Brooklyn',           coords: [-73.9875, 40.6900] },
        { name: 'Disabled in Action meeting', kind: 'meeting', address: '83 Maiden Lane, Manhattan',        coords: [-74.0066, 40.7078] }
    ],

    // Disability Pride Parade, approximate: Madison Square Park to Union Square along Broadway.
    paradeRoute: [
        [-73.9887, 40.7445], [-73.9890, 40.7435], [-73.9892, 40.7425], [-73.9894, 40.7413], [-73.9895, 40.7404],
        [-73.9897, 40.7397], [-73.9899, 40.7390], [-73.9901, 40.7383], [-73.9903, 40.7376], [-73.9905, 40.7369]
    ],

    // Where the Seoul participants lived, at district level, spread across the
    // metropolitan area. Points are placed inside the district, not at addresses.
    seoulHomes: [
        [126.880, 37.658], [127.056, 37.654], [127.025, 37.640], [127.016, 37.606],
        [126.930, 37.602], [126.967, 37.579], [126.983, 37.576], [126.850, 37.558],
        [126.812, 37.588], [126.865, 37.525], [126.876, 37.513], [126.846, 37.495],
        [126.940, 37.512], [126.953, 37.478], [127.047, 37.470], [127.028, 37.440],
        [127.126, 37.545], [127.138, 37.527], [127.195, 37.610], [126.770, 37.640],
        [126.902, 37.482], [127.100, 37.490]
    ],

    // People with a disability by borough, ACS 2020-2024 averages (via USAFacts).
    boroughs: [
        { name: 'Bronx',         pct: 17.7, count: 246300, coords: [-73.865, 40.845] },
        { name: 'Manhattan',     pct: 11.9, count: 192600, coords: [-73.968, 40.778] },
        { name: 'Brooklyn',      pct: 11.5, count: 300400, coords: [-73.945, 40.650] },
        { name: 'Staten Island', pct: 11.1, count: 54600,  coords: [-74.145, 40.580] },
        { name: 'Queens',        pct: 10.9, count: 252800, coords: [-73.820, 40.705] }
    ],

    // NYU Rudin Center (2017), p. 21: the 15 subway stations without ADA access with the most
    // AAR pickups and drop-offs within a quarter mile in 2015, priced at $70 a trip.
    rudinStations: [
        { name: '7 Av (F, G)',            cost: 3234630, coords: [-73.9802, 40.6663] },
        { name: '86 St (4, 5, 6)',        cost: 3161200, coords: [-73.9556, 40.7795] },
        { name: '3 Av (L)',               cost: 3036180, coords: [-73.9861, 40.7329] },
        { name: '125 St (2, 3)',          cost: 2689260, coords: [-73.9454, 40.8077] },
        { name: '77 St (4, 6)',           cost: 2638440, coords: [-73.9597, 40.7736] },
        { name: '18 Av (F)',              cost: 2451400, coords: [-73.9768, 40.6299] },
        { name: '103 St (4, 6)',          cost: 2441810, coords: [-73.9475, 40.7906] },
        { name: '33 St (4, 6)',           cost: 2332960, coords: [-73.9822, 40.7461] },
        { name: '116 St (2, 3)',          cost: 2307690, coords: [-73.9496, 40.8022] },
        { name: 'Avenue M (B, Q)',        cost: 2242660, coords: [-73.9591, 40.6175] },
        { name: 'Kingston–Throop (A, C)', cost: 2190720, coords: [-73.9405, 40.6799] },
        { name: '71 Av (E, F, M, R)',     cost: 2182670, coords: [-73.8443, 40.7216] },
        { name: '96 St (4, 6)',           cost: 2164820, coords: [-73.9510, 40.7856] },
        { name: '23 St (A, C, E)',        cost: 2078370, coords: [-73.9980, 40.7459] },
        { name: '63 Dr–Rego Park (E, M, R)', cost: 2015790, coords: [-73.8616, 40.7299] }
    ],

    // Routes. Stops are shown at neighborhood level; paths follow
    // major roads and bridges only roughly. Keep them coarse.
    routes: {
        // Ride 1, Mr. J: Flushing Meadows, Queens to the Disabled in Action meeting in Lower Manhattan.
        // Shared route: the van crossed Central Park to drop another rider on the Upper West Side, then crossed back and went downtown.
        // The pickup and the other rider's stop are shown at neighborhood level on purpose.
        ride1: {
            stops: [
                { name: 'Flushing Meadows, Queens', coords: [-73.8420, 40.7380] },
                { name: "Another rider's stop, Upper West Side", coords: [-73.9740, 40.7900] },
                { name: 'DIA meeting', coords: [-74.0066, 40.7078] }
            ],
            // Over the Triborough, across Central Park to the Upper West Side drop-off, back across the park,
            // then down the FDR Drive to Lower Manhattan.
            path: [[-73.8420, 40.7380], [-73.8530, 40.7500], [-73.8750, 40.7580], [-73.8950, 40.7680], [-73.9120, 40.7750],
                   [-73.9260, 40.7830], [-73.9330, 40.7960], [-73.9400, 40.7890], [-73.9450, 40.7860], [-73.9530, 40.7890],
                   [-73.9580, 40.7920], [-73.9660, 40.7960], [-73.9700, 40.7950], [-73.9740, 40.7900], [-73.9730, 40.7860],
                   [-73.9700, 40.7840], [-73.9640, 40.7820], [-73.9590, 40.7800], [-73.9520, 40.7770], [-73.9460, 40.7740],
                   [-73.9500, 40.7700], [-73.9620, 40.7570], [-73.9710, 40.7420], [-73.9745, 40.7265], [-73.9770, 40.7140],
                   [-73.9905, 40.7090], [-74.0020, 40.7050], [-74.0066, 40.7078]]
        },
        // Ride 2, Mr. J: DIA meeting to Ridgewood, Queens, by way of Sunnyside (GPS on the ride videos).
        ride2: {
            stops: [
                { name: 'DIA meeting', coords: [-74.0066, 40.7078] },
                { name: 'Ridgewood, Queens', coords: [-73.9010, 40.7020] }
            ],
            path: [[-74.0066, 40.7078], [-74.0020, 40.7050], [-73.9905, 40.7090], [-73.9770, 40.7140], [-73.9745, 40.7265],
                   [-73.9720, 40.7420], [-73.9600, 40.7440], [-73.9450, 40.7430], [-73.9300, 40.7400], [-73.9200, 40.7390],
                   [-73.9140, 40.7300], [-73.9100, 40.7180], [-73.9050, 40.7080], [-73.9010, 40.7020]]
        },
        // Ride 3, Ms. P: Crown Heights, Brooklyn to Mount Sinai on Fifth Avenue
        ride3: {
            stops: [
                { name: 'Crown Heights, Brooklyn', coords: [-73.9450, 40.6700] },
                { name: 'Mount Sinai, Fifth Ave', coords: [-73.9563, 40.7863] }
            ],
            path: [[-73.9450, 40.6700], [-73.9580, 40.6830], [-73.9750, 40.6900], [-73.9905, 40.6990],
                   [-73.9969, 40.7061], [-74.0005, 40.7105], [-73.9950, 40.7080], [-73.9770, 40.7140], [-73.9745, 40.7265],
                   [-73.9710, 40.7420], [-73.9620, 40.7570], [-73.9500, 40.7700], [-73.9425, 40.7830], [-73.9465, 40.7850],
                   [-73.9563, 40.7863]],
            color: '#2F5E73'
        },
        // Disability Pride Parade, Oct 18, 2026: down Broadway from Madison Square Park into Union Square.
        // From the parade's own map (not to scale), so approximate. The AAR dispatch points come from that map.
        parade: {
            stops: [
                { name: 'Parade start, Broadway & 26th St', coords: [-73.9887, 40.7445] },
                { name: 'AAR drop-off', coords: [-73.9866, 40.7418] },
                { name: 'AAR pickup', coords: [-73.9915, 40.7362] },
                { name: 'Union Square festival', coords: [-73.9906, 40.7357] }
            ],
            path: [[-73.9887, 40.7445], [-73.9890, 40.7435], [-73.9892, 40.7425], [-73.9894, 40.7413], [-73.9895, 40.7404],
                   [-73.9897, 40.7397], [-73.9899, 40.7390], [-73.9901, 40.7383], [-73.9903, 40.7376], [-73.9905, 40.7369],
                   [-73.9903, 40.7364], [-73.9905, 40.7358]]
        },
        // A past trip rider A described: Brooklyn to Staten Island, by way of Lower Manhattan.
        detour: {
            path: [[-73.978, 40.672], [-73.996, 40.686], [-74.012, 40.700], [-74.016, 40.712], [-74.012, 40.700],
                   [-74.000, 40.684], [-74.018, 40.650], [-74.035, 40.618], [-74.050, 40.606], [-74.080, 40.600]],
            color: '#9A5B13'
        },
        // The eligibility trips from the social worker interview: borough level only.
        relay: {
            from: { center: [-73.8830, 40.7520], radiusKm: 2.6 },
            to:   { center: [-73.9700, 40.5820], radiusKm: 2.8 },
            path: [[-73.8830, 40.7520], [-73.8900, 40.7330], [-73.9020, 40.7100], [-73.9180, 40.6860],
                   [-73.9300, 40.6600], [-73.9430, 40.6360], [-73.9560, 40.6120], [-73.9700, 40.5820]],
            roundTrip: true,   // the dot runs down to Coney Island and back again
            color: '#9A5B13'
        }
    },

    // Sections for the table of contents. Each section opens with a divider card (id 'sec-N').
    sections: [
        { id: 'sec-1', title: 'New York', chapters: ['nyc', 'whynyc', 'system'] },
        { id: 'sec-2', title: 'Getting in', chapters: ['orgs', 'rain', 'eligibility'] },
        { id: 'sec-3', title: 'Two ideas', chapters: ['framework', 'architecture'] },
        { id: 'sec-4', title: 'Waiting', chapters: ['cutoff', 'curb', 'web'] },
        { id: 'sec-5', title: 'Riding along', chapters: ['method', 'ride1', 'inside', 'caught', 'tenpercent', 'seoul'] },
        { id: 'sec-6', title: 'Interlude: Union Square', chapters: ['parade', 'unionsquare'] },
        { id: 'sec-7', title: 'Counting and riding', chapters: ['numbers', 'rudin', 'ride2', 'detour', 'crownheights', 'ride3', 'lottery', 'lift'] },
        { id: 'sec-8', title: 'How we know what we know', chapters: ['knowing', 'metadata', 'privacy', 'learned', 'bands', 'measures', 'questions', 'answers', 'validity'] }
    ],

    chapters: [
        {
            id: 'title',
            style: 'hero',
            alignment: 'full',
            kicker: 'A map companion to the final presentation',
            title: 'On the Way',
            description: 'Exploring everyday mobility with paratransit users in New York City.',
            say: 'Map of New York City.',
            location: { center: [-73.95, 40.73], zoom: 9.7, pitch: 0, bearing: 0 },
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'overview',
            alignment: 'left',
            kicker: 'How this was made',
            title: 'Three interviews, three rides',
            description: 'This site and the paper behind it draw on one semester of fieldwork, entered through the organizations and rides that make up an Access-A-Ride trip.',
            pairsHead: ['Material', 'What it is'],
            pairs: [
                { rule: 'Three sit-down interviews', labor: 'A social worker on the eligibility process; a senior organizer at New York Lawyers for the Public Interest; the executive director of the Brooklyn Center for Independence of the Disabled' },
                { rule: 'Three go-along rides, two riders', labor: 'Two trips with Mr. J (a minivan, then a sedan); one trip with Ms. P (a lift-equipped van)' },
                { rule: 'A meeting and a parade', labor: 'A monthly Disabled in Action meeting in Lower Manhattan; a shift as an information and language-access volunteer at the NYC Disability Pride Parade' },
                { rule: 'Photographs and video', labor: 'Taken during the rides, with consent, cropped and stripped of location data' }
            ],
            description1: 'The rides are where the waiting became visible. In an interview a rider summarizes a trip in a sentence; on a trip, the same rider narrates it minute by minute, while it is happening.',
            note: 'Fuller account in the accompanying paper, §3 “Setting and methods.”',
            say: 'Map of New York City, unchanged from the opening view.',
            location: { center: [-73.95, 40.73], zoom: 9.7, pitch: 0, bearing: 0 },
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'sec-1',
            style: 'accent toc',
            alignment: 'full',
            toc: 1,
            say: 'Section 1 of 8: New York. The map stays where it was.',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'nyc',
            alignment: 'left',
            kicker: 'New York',
            title: 'Almost a million New Yorkers',
            description: 'Almost one million people in New York City live with a disability, about 11% of the city. The rate is highest in the Bronx, where nearly one in five residents reports a disability.',
            pairsHead: ['Borough', 'People with a disability'],
            pairs: [
                { rule: 'Bronx', labor: '17.7% · about 246,000' },
                { rule: 'Manhattan', labor: '11.9% · about 193,000' },
                { rule: 'Brooklyn', labor: '11.5% · about 300,000' },
                { rule: 'Staten Island', labor: '11.1% · about 55,000' },
                { rule: 'Queens', labor: '10.9% · about 253,000' }
            ],
            description1: 'Brooklyn has the most people with disabilities in absolute numbers, the Bronx the highest share. Circles on the map are sized by number of people.',
            note: 'NYC Mayor’s Office for People with Disabilities, Disability Statistics in NYC; U.S. Census Bureau, American Community Survey 2020–2024, via USAFacts.',
            say: 'Map of the five boroughs with a circle on each, sized by the number of people with disabilities and labeled with the share.',
            location: { center: [-73.94, 40.70], zoom: 9.7, pitch: 0, bearing: 0 },
            onChapterEnter: [
                { layer: 'boroughs-circles', opacity: 0.85 },
                { layer: 'boroughs-labels', opacity: 1 }
            ],
            onChapterExit: [
                { layer: 'boroughs-circles', opacity: 0 },
                { layer: 'boroughs-labels', opacity: 0 }
            ]
        },
        {
            id: 'whynyc',
            alignment: 'right',
            valign: 'top',
            kicker: 'Why New York?',
            title: 'A city of islands and stairs',
            description: 'Four of the five boroughs sit on islands, so many trips cross water by bridge or tunnel. The subway, opened in 1904, was built with stairs. Each of my rides crossed the East River: over the Triborough Bridge, through the Queens-Midtown Tunnel, over the Brooklyn Bridge.',
            stats: [
                { value: '155 / 493', label: 'subway and SIR stations with step-free access, end of 2025' },
                { value: '95%', label: 'the goal, by 2055, under the 2023 settlement' },
                { value: '1,500+', label: 'of 14,000 bus stops that do not meet ADA rules' }
            ],
            youtube: {
                id: 'ZB11SBhLnm8',
                title: 'How Wheelchair Friendly is New York’s Subway System Really? (Brut America, 2022)',
                caption: 'Reporter Rebecca Suner rides the subway with wheelchair user Lauren Brooks. Brut America, 2022.'
            },
            description1: 'Accessible stations cluster in Manhattan: 61, against 42 in Brooklyn, 26 in Queens, 20 in the Bronx, and 6 on Staten Island. In 2018 the City Comptroller counted 62 of the subway’s 122 neighborhoods as “ADA transit deserts,” with no accessible station at all, 55 of them in the Bronx, Brooklyn, and Queens.',
            description2: 'Every one of the 5,800 city buses can carry a wheelchair, and elevators worked about 97.6% of the time in 2025. For people who cannot reach a working elevator or an accessible stop, Access-A-Ride is what is left.',
            note: 'NYC MOPD, AccessibleNYC 2025, Transportation; NYC Comptroller, Service Denied (2018); MTA settlement with disability advocates (2023). Video: Brut America (2022).',
            say: 'Tilted 3D satellite view up the East River from the Brooklyn Bridge, with Lower Manhattan’s towers on the left, Brooklyn on the right, and the Manhattan and Williamsburg bridges beyond.',
            location: { center: [-73.9935, 40.7075], zoom: 14.3, pitch: 72, bearing: -28 },
            orbit: 20,
            satellite: true,
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'system',
            alignment: 'left',
            valign: 'bottom',
            kicker: 'Background',
            title: 'What is Access-A-Ride?',
            description: 'The paratransit service that MTA New York City Transit runs for people whose disabilities keep them from using buses and subways all or part of the time. The ADA requires it to be comparable to fixed-route service.',
            stats: [
                { value: '~195,000', label: 'registered riders, December 2025' },
                { value: '10 million', label: 'trips completed in 2025' },
                { value: '40,000+', label: 'trips scheduled on peak days' }
            ],
            description1: 'About 75% of riders are 65 or older and about 15% use wheelchairs. Roughly 1,150 dedicated vehicles carry part of the load; about two-thirds of trips go through brokers, such as for-hire cars. The fare is $3.00, the same as the subway.',
            description2: 'Nearly 5,000 people a month need an in-person eligibility assessment. Advocates are pushing for later booking, wider on-demand service, and broader rider surveys.',
            note: 'NYC MOPD, AccessibleNYC 2025, Transportation.',
            say: 'Map tilts over the five boroughs.',
            location: { center: [-73.94, 40.70], zoom: 9.6, pitch: 35, bearing: -20 },
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'sec-2',
            style: 'accent toc',
            alignment: 'full',
            toc: 2,
            say: 'Section 2 of 8: Getting in. The map stays where it was.',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'orgs',
            alignment: 'right',
            valign: 'top',
            kicker: 'Access and recruitment',
            title: 'Getting in through organizations',
            description: 'I started with organizations that work on paratransit. Each one opened a door, and each door shapes which riders I can meet.',
            list: [
                '<strong>NYLPI</strong>, Midtown. Leads the AARRG! campaign. I interviewed its senior organizer.',
                '<strong>BCID</strong>, Downtown Brooklyn. Part of the coalition. I spoke with its executive director.',
                '<strong>Disabled in Action</strong>, lower Manhattan. I attended a monthly meeting and handed out flyers.'
            ],
            say: 'Map showing three markers: NYLPI in Midtown, BCID in Downtown Brooklyn, and the Disabled in Action meeting space in lower Manhattan.',
            bounds: [[-74.03, 40.675], [-73.95, 40.765]],
            pitch: 40, bearing: 15,
            onChapterEnter: [
                { layer: 'places-circle', opacity: 1 },
                { layer: 'places-label', opacity: 1 }
            ],
            onChapterExit: [
                { layer: 'places-circle', opacity: 0 },
                { layer: 'places-label', opacity: 0 }
            ]
        },
        {
            id: 'rain',
            style: 'soft',
            alignment: 'left',
            kicker: 'A first field moment',
            title: 'After a meeting, in the rain',
            tags: ['Jottings', 'Pure observation'],
            image: 'assets/rain.png',
            alt: 'An Access-A-Ride bus at a rainy curb, a passerby with a red umbrella, and a person on a scooter farther back.',
            caption: 'Photo taken after the meeting. The marker shows the area, not the exact spot.',
            listTitle: '<strong>From my jottings</strong>',
            list: [
                'Several people waited at once, and the pickup window is 30 minutes, so no one could know when the ride would come.',
                'Several vehicles arrived. People walked toward one hoping it was theirs, then went back to the building front to get out of the rain.',
                'I almost never saw a wheelchair user holding an umbrella while operating their own chair.',
                'One person had to leave the meeting in a hurry.'
            ],
            description1: '<em>What does “waiting” look like, and who sees it, outside the vehicle itself?</em>',
            say: 'Map flies low over lower Manhattan, near the meeting space.',
            location: { center: [-74.0066, 40.7078], zoom: 15.6, pitch: 60, bearing: -25 },
            onChapterEnter: [
                { layer: 'places-circle', opacity: 1 },
                { layer: 'places-label', opacity: 1 }
            ],
            onChapterExit: [
                { layer: 'places-circle', opacity: 0 },
                { layer: 'places-label', opacity: 0 }
            ]
        },
        {
            id: 'eligibility',
            alignment: 'right',
            valign: 'bottom',
            kicker: 'My first interview · A social worker',
            title: 'Before the first ride',
            tags: ['Administrative burden', 'Informational predictability', 'Interdependence'],
            description: 'My first interview was with a social worker, who told me about a client who had to attend a program a court required. To get there, the client needed Access-A-Ride. To get Access-A-Ride, the client first had to be found eligible.',
            orderedTitle: '<strong>The steps, as the social worker described them</strong>',
            ordered: [
                'A clinic visit to get the medical paperwork.',
                'An in-person assessment at an Access-A-Ride eligibility center, reached by Access-A-Ride itself.',
                'Then the rides to the program itself: from Jackson Heights, Queens, down to near Coney Island, Brooklyn, and the same distance back the same day.'
            ],
            chainTitle: 'The client spoke very little English, and the social worker did not speak the client’s language. Every call to arrange this went through four people:',
            chainLabel: 'Every phone call went through four parties: the social worker, an interpreter, the client, and an Access-A-Ride agent.',
            chain: ['Social worker', 'Interpreter', 'Client', 'AAR agent'],
            list: [
                'Each leg crossed most of the city, about 13 miles apart in a straight line and farther by road, on a shared route.',
                'The pickup spot was not clear, and at least once the client missed the ride.',
                'Drivers and the client could not understand each other.',
                'Strangers on the street sometimes helped the client find the vehicle.',
                'It got easier later, the social worker said, but it never became simple.'
            ],
            description2: 'Sunaura Taylor, walking with Judith Butler in <em>Examined Life</em>, says that people are interdependent in many ways. Here, interdependence filled the gaps the system left: an interpreter on the line, strangers on the sidewalk. <em>Who carries the uncertainty when the rider cannot ask, in their own language, “Where is my ride?”</em>',
            note: 'Paraphrased from the interview. The client is not named, and the language is left out to protect them. The areas on the map are neighborhoods, not addresses.',
            say: 'Map draws the line from Jackson Heights in Queens down to near Coney Island in Brooklyn, the length of two boroughs, and back.',
            bounds: [[-74.01, 40.565], [-73.84, 40.78]],
            pitch: 35, bearing: -15,
            draw: 'relay',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'sec-3',
            style: 'accent toc',
            alignment: 'full',
            toc: 3,
            say: 'Section 3 of 8: Two ideas. The map stays where it was.',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'framework',
            alignment: 'right',
            valign: 'bottom',
            kicker: 'Two concepts from my research',
            title: 'Waiting and uncertainty',
            description: '<strong>Waiting</strong> is the experience: hours on a curb, in a lobby, in a van. <strong>Uncertainty</strong> is the structure underneath it: not knowing when, or whether, the ride will come. Two concepts from my earlier work frame these rides, one from the system’s side and one from the rider’s.',
            listTitle: '<strong>The concepts</strong>',
            list: [
                '<strong>Temporal risk transfer</strong> (system side): the process through which an institution maintains functioning by assigning temporal variability and delay to users, through rules that govern readiness, waiting and recourse and through metrics that record performance.',
                '<strong>Experiential stability</strong> (rider side): the degree to which a journey can be completed without disproportionate cognitive burden, informational uncertainty, interactional unpredictability, or environmental disruption, at every stage of the chain and across repeated trips (Kang, 2027).'
            ],
            quote: {
                text: '“Waiting is one of the privileged ways of experiencing the effect of power.”',
                cite: 'Pierre Bourdieu, <em>Pascalian Meditations</em> (2000), p. 228'
            },
            description1: 'Experiential stability has four dimensions: <em>structural reliability</em>, <em>informational predictability</em>, <em>interactional consistency</em>, and <em>environmental legibility</em>. The tags on each chapter below show which concepts it is about.',
            note: 'I brought both concepts into the field from earlier work. The last chapters ask what the rides taught me that the concepts did not.',
            say: 'Map pulls back over the city, showing all three ride routes.',
            location: { center: [-73.93, 40.735], zoom: 10.6, pitch: 50, bearing: -35 },
            routes: ['ride1', 'ride2', 'ride3'],
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'architecture',
            alignment: 'center',
            valign: 'bottom',
            kicker: 'Temporal risk transfer',
            title: 'The architecture of waiting',
            tags: ['Temporal risk transfer', 'Enforced waiting zone'],
            description: 'Five rules, one mechanism. Each rule makes the agency’s work more predictable. Each also turns an operational uncertainty into something the rider does.',
            pairsCaption: 'Shaded rows: the enforced waiting zone, where the window and the threshold together turn the system’s variability into rider labor.',
            pairs: [
                { rule: 'Advance booking', detail: 'Trips booked at least a day ahead', labor: 'Decide your day in advance' },
                { rule: 'Booking cutoff', detail: 'Closes 5 p.m. the day before', labor: 'Miss it, lose tomorrow' },
                { rule: 'Pickup window', detail: 'A span of time around pickup', labor: 'Be ready, stay by the door', zone: true },
                { rule: 'Waiting threshold', detail: 'Up to 30 min before an alternative', labor: 'Keep waiting, keep checking', zone: true },
                { rule: 'Shared routing', detail: 'Several riders, one route', labor: 'A 10-minute trip becomes 40' }
            ],
            description1: 'The next chapters follow these rules in order, through what the riders and the social worker told me.',
            say: 'Map tilts over Midtown and turns slowly.',
            location: { center: [-73.985, 40.755], zoom: 13.4, pitch: 55, bearing: 30 },
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'sec-4',
            style: 'accent toc',
            alignment: 'full',
            toc: 4,
            say: 'Section 4 of 8: Waiting. The map stays where it was.',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'cutoff',
            alignment: 'left',
            valign: 'bottom',
            kicker: 'Waiting, part 1',
            title: '5 p.m. yesterday',
            tags: ['Advance booking', 'Booking cutoff', 'Temporal inscription'],
            description: 'Trips are booked one or two days ahead, and booking closes at 5 p.m. the day before. Same-day trips are not available. Tomorrow has to be decided today.',
            quote: {
                text: '“Life does not stop at 5 p.m.”',
                cite: 'Elizabeth Valdez, BCID, testifying to the MTA, as reported by amNY'
            },
            description1: 'A rider I rode with put it in everyday terms: after 5 p.m. you cannot change where you go. If plans change, and you would rather have dinner with family than go home, the ride does not change with you. He also showed me the way around it. A rider taking more than one trip in a day can call before the second one, say the appointment is running late, and be authorized to take a taxi and claim the fare back. \u201cYou just make something up,\u201d he said. A yellow cab receipt is meter-based and shows no addresses, so the trip claimed is not the trip taken \u2014 which is how, that afternoon, he went to his daughter\u2019s neighborhood for dinner instead of home.',
            description2: 'The workaround is not evenly available. It has to be financed first \u2014 \u201cit takes three months to get paid back, but I can afford it\u201d \u2014 and Ms. P, who says plainly that she has \u201cthe privilege of having an education,\u201d gave up on reimbursement anyway: \u201ctoo much work \u2026 I called, and they never explained it.\u201d The rules apply to everyone; the escape from them does not. He also told me how he explains the schedule. In the 1980s, he said, routes were planned overnight on the scale model of the city at the Queens Museum, with string. I have not confirmed the story. It is how a rider makes sense of a system that cannot change after 5 p.m. Jane Guyer (2007) calls this kind of time, filled with fixed deadlines, punctuated time.',
            note: 'Booking rules from MTA, “Booking and managing an Access-A-Ride trip.” Rider’s words paraphrased from go-along ride 1.',
            say: 'Map flies to the Queens Museum in Flushing Meadows Corona Park and turns slowly.',
            location: { center: [-73.8468, 40.7458], zoom: 16.2, pitch: 55, bearing: 40 },
            satellite: true,
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'curb',
            alignment: 'left',
            valign: 'top',
            kicker: 'Waiting, part 2',
            title: 'The curb',
            tags: ['Enforced waiting zone', 'Institutionalized lateness', 'Vigilance', 'Environmental legibility'],
            description: 'Riders must be ready at the start of their pickup window and be prepared to wait up to 30 minutes after the scheduled time. A driver waits five minutes. If the rider is not there, the trip can count as a no-show against the rider.',
            image: 'assets/ride-corner.jpg',
            alt: 'A street corner seen through a vehicle window, with a crosswalk, a no-standing sign, parked cars, and a tree in yellow autumn leaves.',
            caption: 'A corner seen through the window during a ride. A plate is blurred.',
            stats: [
                { value: '30 min', label: 'the rider is told to wait' },
                { value: '5 min',  label: 'the driver waits' },
                { value: '30 min', label: 'before the vehicle shows in the app' }
            ],
            description1: 'Barry Schwartz (1974) argued that being made to wait tells people their time counts for less. David Bissell (2007) shows waiting is not empty: the body stays alert, scanning the street for a vehicle that might be yours.',
            description2: 'Between the curb and the door, the street matters too. The rider described broken sidewalks, construction, scaffolding, and scooters left on the sidewalk, and said it differs a lot from one neighborhood to the next.',
            note: 'Rules from MTA, “Take a trip on Access-A-Ride,” and the No-Show policy.',
            say: 'Map flies low over the streets of Lower Manhattan near the meeting.',
            location: { center: [-74.0066, 40.7078], zoom: 16.2, pitch: 65, bearing: 200 },
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'web',
            alignment: 'full',
            kicker: 'Waiting, part 3',
            title: 'Three words for one trip',
            description: '<svg class="wide-only" viewBox="0 0 760 510" width="100%" role="img" aria-label="A triad diagram built from the paper title. Three connected nodes, not opposites: Waiting, full not empty; Interaction, done with others; and Uncertainty, carried by the rider. Concrete details of a trip attach to one node or bridge two of them. Waiting holds leaving an hour early and the sense that waiting is full, not empty. Interaction holds checking vans at the curb. Uncertainty holds which 10 percent, an algorithm lottery, booking by 5 p.m., and a missed van counted as a no-show. Bridging pairs: the 30-minute window joins waiting and uncertainty, securing the chair joins interaction and waiting, and phoning to be found joins interaction and uncertainty." style="display:block;height:auto;max-width:100%;margin:4px 0 16px;font-family:inherit"><g stroke="#4C1130" stroke-width="1.6" stroke-opacity=".5" fill="none"><line x1="190" y1="150" x2="566" y2="150"/><line x1="566" y1="150" x2="380" y2="402"/><line x1="380" y1="402" x2="190" y2="150"/></g><g stroke="#4C1130" stroke-width="1.1" stroke-opacity=".34" fill="none"><line x1="150" y1="40" x2="190" y2="150"/><line x1="372" y1="34" x2="190" y2="150"/><line x1="372" y1="34" x2="380" y2="402"/><line x1="612" y1="40" x2="566" y2="150"/><line x1="612" y1="40" x2="190" y2="150"/><line x1="96" y1="250" x2="190" y2="150"/><line x1="662" y1="252" x2="566" y2="150"/><line x1="662" y1="252" x2="380" y2="402"/><line x1="112" y1="452" x2="380" y2="402"/><line x1="380" y1="488" x2="380" y2="402"/><line x1="628" y1="452" x2="380" y2="402"/><line x1="652" y1="360" x2="380" y2="402"/></g><ellipse cx="190" cy="150" rx="78" ry="50" fill="#4C1130"/><text x="190" y="148" text-anchor="middle" font-size="16" font-weight="700" letter-spacing=".8" fill="#ffffff">WAITING</text><text x="190" y="167" text-anchor="middle" font-size="10.5" font-style="italic" fill="#e7cfd9">full, not empty</text><ellipse cx="566" cy="150" rx="78" ry="50" fill="#4C1130"/><text x="566" y="148" text-anchor="middle" font-size="16" font-weight="700" letter-spacing=".8" fill="#ffffff">INTERACTION</text><text x="566" y="167" text-anchor="middle" font-size="10.5" font-style="italic" fill="#e7cfd9">done with others</text><ellipse cx="380" cy="402" rx="78" ry="50" fill="#4C1130"/><text x="380" y="400" text-anchor="middle" font-size="16" font-weight="700" letter-spacing=".8" fill="#ffffff">UNCERTAINTY</text><text x="380" y="419" text-anchor="middle" font-size="10.5" font-style="italic" fill="#e7cfd9">carried by the rider</text><rect x="60.5" y="25" width="179" height="30" rx="15" fill="#F4ECEF" stroke="#4C1130" stroke-width="1.3"/><text x="150" y="44.5" text-anchor="middle" font-size="13" font-weight="500" fill="#4C1130">Leaving an hour early</text><rect x="286" y="19" width="172" height="30" rx="15" fill="#F4ECEF" stroke="#4C1130" stroke-width="1.3"/><text x="372" y="38.5" text-anchor="middle" font-size="13" font-weight="500" fill="#4C1130">The 30-minute window</text><rect x="533.5" y="25" width="157" height="30" rx="15" fill="#F4ECEF" stroke="#4C1130" stroke-width="1.3"/><text x="612" y="44.5" text-anchor="middle" font-size="13" font-weight="500" fill="#4C1130">Securing the chair</text><rect x="14" y="235" width="164" height="30" rx="15" fill="#F4ECEF" stroke="#4C1130" stroke-width="1.3"/><text x="96" y="254.5" text-anchor="middle" font-size="13" font-weight="500" fill="#4C1130">Scanning the street</text><rect x="580" y="237" width="164" height="30" rx="15" fill="#F4ECEF" stroke="#4C1130" stroke-width="1.3"/><text x="662" y="256.5" text-anchor="middle" font-size="13" font-weight="500" fill="#4C1130">Phoning to be found</text><rect x="55.5" y="437" width="113" height="30" rx="15" fill="#F4ECEF" stroke="#4C1130" stroke-width="1.3"/><text x="112" y="456.5" text-anchor="middle" font-size="13" font-weight="500" fill="#4C1130" font-style="italic">“Which 10%?”</text><rect x="294" y="473" width="172" height="30" rx="15" fill="#F4ECEF" stroke="#4C1130" stroke-width="1.3"/><text x="380" y="492.5" text-anchor="middle" font-size="13" font-weight="500" fill="#4C1130">An algorithm lottery</text><rect x="553" y="437" width="150" height="30" rx="15" fill="#F4ECEF" stroke="#4C1130" stroke-width="1.3"/><text x="628" y="456.5" text-anchor="middle" font-size="13" font-weight="500" fill="#4C1130">Booking by 5 p.m.</text><rect x="559" y="345" width="186" height="30" rx="15" fill="#F4ECEF" stroke="#4C1130" stroke-width="1.3"/><text x="652" y="364.5" text-anchor="middle" font-size="13" font-weight="500" fill="#4C1130">A no-show on the rider</text></svg><div class="narrow-only"><ul class="branches"><li><strong>WAITING — full, not empty</strong><ul><li>Leaving an hour early</li><li>The 30-minute window</li><li>Securing the chair</li><li>Scanning the street</li></ul></li><li><strong>INTERACTION — done with others</strong><ul><li>Securing the chair</li><li>Phoning to be found</li></ul></li><li><strong>UNCERTAINTY — carried by the rider</strong><ul><li>The 30-minute window</li><li>Phoning to be found</li><li>“Which 10%?”</li><li>An algorithm lottery</li><li>Booking by 5 p.m.</li><li>A no-show on the rider</li></ul></li></ul></div>',
            description1: 'The title of the project names three things at once — waiting, interaction, uncertainty — and a single trip holds all three. Waiting is the time the rider has to manage; interaction is the work done with drivers and other riders inside it; uncertainty is what the agency keeps as a priced risk and the rider carries as something she cannot price. The details of a morning each attach to one of the three, and the ones that bridge two of them — the 30-minute window, securing the chair, the phone call to be found — are where the trip is actually lived.',
            note: 'The three nodes are the title of the project; the details are drawn from Sections 3 and 4. They are facets of one trip, not opposed ends.',
            say: 'A triangle diagram with three nodes — waiting, interaction and uncertainty — and the details of a trip attached around them.',
            location: { center: [-73.95, 40.72], zoom: 10.2, pitch: 0, bearing: 0 },
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'sec-5',
            style: 'accent toc',
            alignment: 'full',
            toc: 5,
            say: 'Section 5 of 8: Riding along. The map stays where it was.',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'method',
            style: 'soft',
            alignment: 'right',
            kicker: 'Method',
            title: 'Going along',
            tags: ['Go-along', 'Jottings', 'Riders’ own words'],
            description: 'A go-along follows people on trips they would take anyway (Kusenbach, 2003). I rode with two riders on three trips, sat where the driver put me, and kept jottings on my phone: “a brief written record of events and impressions captured in key words and phrases” (Emerson, Fretz, &amp; Shaw, 2011).',
            listTitle: '<strong>What the class readings taught me to look for</strong>',
            list: [
                '<strong>Talk in motion.</strong> John L. Jackson Jr. walked beside Todd while Todd put up posters in Harlem, and heard on the street what he had not heard across a desk. In <em>Harlemworld</em>, even pace is read socially: for one resident, “Walking is transportation”; for others, “walking is the activity.” On Access-A-Ride, the rider does not choose the pace.',
                '<strong>Walking together.</strong> In <em>Examined Life</em>, Sunaura Taylor and Judith Butler walk through San Francisco and ask what a body can do, and who decides the “right” way to use one. Riding together asks the same of the vehicle.',
                '<strong>Riders’ own words.</strong> Terry Williams’s “The Mission” follows a journey through the city in the participants’ own term for it. I keep riders’ words where I can: “Stress-A-Ride,” “a UPS package,” “tricks.”'
            ],
            note: 'Jottings were typed on my phone during the rides and written up afterward.',
            say: 'Satellite view of Flushing Meadows Corona Park, Queens, where ride 1 begins.',
            location: { center: [-73.8455, 40.7420], zoom: 14.8, pitch: 0, bearing: 0 },
            satellite: true,
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'ride1',
            alignment: 'left',
            kicker: 'Go-along ride 1 of 3 · Mr. J',
            title: 'Flushing Meadows to the DIA meeting',
            tags: ['Informational predictability', 'Environmental legibility', 'Structural reliability'],
            description: 'Mr. J has a neuromuscular disability that began with a serious illness, and he walks with leg braces. He was going from Flushing Meadows, Queens, to the Disabled in Action meeting in Lower Manhattan. He usually travels with the on-demand e-hail pilot, which he estimated reaches about 1,000 people and is closed to new riders. This trip was a regular Access-A-Ride trip, “the experience I always hope to avoid.”',
            list: [
                'Pickups in public places, like parks and sports fields, are especially hard, Mr. J said. There is no front door to wait at, several parking lots sit inside the park, and the address on the booking does not tell the driver which one the rider is standing in, so the two sides stay on the phone to close the gap.',
                'Leaving Queens, it happened. He had to call the driver several times before they found each other in the parking lot.',
                'He had asked for a 1 p.m. drop-off. The pickup came about an hour and a half early, for a trip of 30 to 40 minutes. My recording timestamps put the actual pickup at 11:29 and the arrival at 12:40, 71 minutes door to door.',
                'For most of the ride he did not know the route. “I don’t know where we’re going,” he said. “That’s the frustrating part.”',
                'The route was shared. Instead of heading straight downtown, the van crossed Central Park to drop another rider near the 96th Street station on the Upper West Side, then crossed the park again. He was already aboard; where the others were going decided where he went first. He read the long way as the contract at work: a drop-off within 30 minutes of 1 p.m. counts as on time.'
            ],
            description1: 'The field has no fixed site. I treat it as a journey that starts where the rider starts.',
            note: 'Stops are shown at neighborhood level. The line follows the GPS stamps on my ride videos and is approximate. Quotes are from my recording, checked against the transcript.',
            say: 'Map draws ride 1, from Flushing Meadows over the Triborough Bridge, across Central Park to another rider\u2019s drop-off on the Upper West Side, back across the park, and down the FDR Drive to the meeting in Lower Manhattan.',
            bounds: [[-74.02, 40.70], [-73.83, 40.81]],
            pitch: 45, bearing: -30,
            draw: 'ride1',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'inside',
            alignment: 'right',
            valign: 'bottom',
            kicker: 'Ride 1, inside',
            title: 'The van itself',
            tags: ['Structural reliability', 'Scripted body'],
            description: 'The vehicle for ride 1 was a black minivan with an accessibility sticker on the back window. Inside, it was very cramped. With several riders in the back, our knees pressed against the seats in front, and there was little room to shift or to set anything down.',
            slidesLabel: 'Photos of the ride 1 minivan',
            slides: [
                { src: 'assets/ride-vehicle.jpg', alt: 'Side of a dark minivan in a parking lot with a blue wheelchair-access sticker on the rear window.', caption: '1. The minivan, with an accessibility sticker on the back window.' },
                { src: 'assets/van-cramped.jpg', alt: 'View from the back seat of the minivan: riders’ legs pressed close together, front seats and the dashboard ahead. A hand is blurred.', caption: '2. The back seat. Knees against the seats in front.' },
                { src: 'assets/van-ramp.jpg', alt: 'The minivan’s rear cargo area: a folded aluminum ramp on the floor with a spare tire lying on top of it, a plastic bag of empty bottles beside it, and scuffed gray panels.', caption: '3. The ramp, folded on the floor under the spare tire and a bag of empty bottles.' },
                { src: 'assets/van-bay.jpg', alt: 'Side view of the cargo area: a Wheelchair Securement Tips sticker on the panel, a floor anchor track, and the spare tire in the space.', caption: '4. The securement sticker, above the space the tire was taking up.' },
                { src: 'assets/ride-securement.jpg', alt: 'A NYC Taxi and Limousine Commission sticker titled Wheelchair Securement Tips, with three drawings showing how to secure motorized and manual wheelchairs.', caption: '5. “Wheelchair Securement Tips,” close up.' },
                { src: 'assets/ride-river.jpg', alt: 'A river and a city skyline seen through a car window under a blue sky with clouds.', caption: '6. Out the side window, the river and the skyline.' }
            ],
            description1: 'The ramp that would let a wheelchair user board was folded on the floor of the cargo area, under the spare tire and a bag of empty bottles. The wheelchair securement sticker hung above the same space. The van was accessible on paper. In practice, the access was buried.',
            description2: 'Overall the van was worn: scuffed panels, a dusty floor, loose items in the back. Mr. J compared it to the cars in the e-hail program: this one, he said, would not pass inspection there.',
            note: 'All photos from ride 1. Faces and riders are left out on purpose; a hand is blurred.',
            say: 'Map follows ride 1 low over the East River.',
            location: { center: [-73.928, 40.787], zoom: 14.2, pitch: 65, bearing: -60 },
            routes: ['ride1'],
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'caught',
            style: 'soft',
            alignment: 'right',
            valign: 'top',
            kicker: 'My position',
            title: 'Caught in the ride',
            tags: ['Caught', 'Learner and researcher', 'Practical knowledge'],
            quote: {
                text: '“There is no room for uninvolved observers.”',
                cite: 'Jeanne Favret-Saada, <em>Deadly Words</em> (1980), “There Must Be a Subject”'
            },
            description: 'Favret-Saada found she could not study witchcraft from a neutral place: people placed her in a position, and she had to work from it. On ride 1, Mr. J placed me too. I was a student, and he would teach me. On the next trip, he said, he would show me “PhD-level Access-A-Ride tricks.”',
            description1: 'Erin O’Connor learned glassblowing to write about it, a double role of learner and researcher. She calls practical skill “the capacity to anticipate the necessary.” Mr. J’s tricks are that kind of knowledge: booking by appointment time because “you’re more likely to be on time,” using the app instead of waiting on hold, padding every trip.',
            description2: 'As an able-bodied researcher, I am a learner here. The riders hold the practical knowledge; my job is to follow it and not to speak for them.',
            note: 'O’Connor, <em>Fire Craft</em> (2025), ch. 3, p. 84. Mr. J’s words from go-along ride 1.',
            say: 'Map turns over the middle of ride 1.',
            location: { center: [-73.90, 40.768], zoom: 13.2, pitch: 55, bearing: 65 },
            routes: ['ride1'],
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'tenpercent',
            alignment: 'left',
            valign: 'bottom',
            kicker: 'Uncertainty, part 1',
            title: 'Which 10 percent?',
            tags: ['Temporal buffering', 'Institutionalized uncertainty'],
            quote: {
                text: '“You can’t be comfortable going 90% within 30, because you don’t know which 10% … So you always have to be outside.”',
                cite: 'Mr. J, go-along ride 1'
            },
            description: 'He described the MTA’s on-time numbers in his own terms: most rides come within the window, but no rider knows whether today is one of the late ones.',
            list: [
                'When he used Access-A-Ride regularly, he told the system his appointment was an hour earlier than it was.',
                'So he arrived either an hour and a half early or on time.',
                'A half-hour doctor’s appointment, with a half-hour ride, took four or five hours of his day.',
                'For the ride home, he booked a later pickup “just in case” the appointment ran over.'
            ],
            description1: 'In my Seoul study I called this practice <em>temporal buffering</em>: leaving far earlier than needed, not as a preference but as a necessity. It is temporal risk transfer seen from the rider’s side. The system’s variability becomes the rider’s padding, planning, and lost hours.',
            note: 'Paraphrased from go-along ride 1, except the quote. He was describing his experience around 2014 to 2016.',
            say: 'Map hovers over the Upper West Side, where the van stopped to drop another rider, and turns slowly.',
            location: { center: [-73.9740, 40.7900], zoom: 14.6, pitch: 58, bearing: 70 },
            routes: ['ride1'],
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'seoul',
            alignment: 'right',
            valign: 'bottom',
            kicker: 'The same tactic, another city',
            title: 'Seoul, 2022 to 2023',
            tags: ['Experiential stability', 'Temporal buffering', 'Vigilance', 'Selective avoidance'],
            description: 'Before New York, I did 22 interviews and 3 go-along observations with disabled adults in the Seoul Metropolitan Area. Despite extensive accessible infrastructure, participants described accessibility as <em>conditionally reliable rather than structurally dependable</em>.',
            quote: {
                text: '“If I need to arrive at nine, I leave before seven. I need extra time for waiting, for transfers, for things that might go wrong.”',
                cite: 'Jae-woo (pseudonym), 24, visual impairment, in Kang (2027)'
            },
            stats: [
                { value: '87–90 min', label: 'average wait for Seoul’s disability call taxis (Lee &amp; Lee, 2023)' },
                { value: '22 + 3', label: 'interviews and go-alongs in my Seoul study' },
                { value: '3', label: 'adaptations: buffering, vigilance, avoidance' }
            ],
            description1: 'The dots on the map are the neighborhoods where participants lived, spread across the metropolitan area, shown by district rather than by address.',
            description2: 'Riders in both cities manage institutionalized uncertainty in the same ways. These adaptations reduce immediate risk, but they cost spontaneity, attention, and participation.',
            note: 'Kang, Y.-J. (2027). Experiential stability and mobility justice. Journal of Transport &amp; Health, 52, 102455. Names in the article are pseudonyms.',
            links: [
                { text: 'See the Seoul counter-mapping project', href: 'https://yk539.github.io/countermapping-webmaps/Project/index.html', alt: true }
            ],
            say: 'Map flies across the world to Seoul. Dots mark the districts where the participants in my Seoul study lived, scattered across the city and into Goyang and Namyangju.',
            location: { center: [126.99, 37.555], zoom: 9.9, pitch: 0, bearing: 0 },
            speed: 7000,
            onChapterEnter: [
                { layer: 'seoul-homes', opacity: 0.9 },
                { layer: 'seoul-glow', opacity: 0.35 }
            ],
            onChapterExit: [
                { layer: 'seoul-homes', opacity: 0 },
                { layer: 'seoul-glow', opacity: 0 }
            ]
        },
        {
            id: 'sec-6',
            style: 'accent toc',
            alignment: 'full',
            toc: 6,
            say: 'Section 6 of 8: Interlude: Union Square. The map stays where it was.',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'parade',
            alignment: 'right',
            valign: 'top',
            kicker: 'Back in New York · Interlude',
            title: 'Disability Pride, down Broadway',
            tags: ['Access', 'Infrastructure'],
            description: 'On October 18, the <a href="https://www.nycdisabilitypride.org/nycdisabilitypride/about-us" target="_blank" rel="noopener">NYC Disability Pride Parade</a> went down Broadway from 26th Street, past Madison Square Park, into Union Square. I volunteered at the information table, working in Korean and English, and used the day to meet riders and organizations.',
            video: 'assets/parade.mp4',
            poster: 'assets/parade-poster.jpg',
            videoLabel: 'A silent 2-second clip at Broadway and East 17th Street as the parade reaches Union Square. People in the crowd are blurred.',
            description1: 'Even a celebration has to be scheduled around paratransit. The parade’s own map marks an Access-A-Ride drop-off by Madison Square Park and a pickup by Union Square, so riders could arrive for the start and leave from the end.',
            note: 'Route and dispatch points from the parade map, which is not to scale. People in the clip are blurred.',
            say: 'Map flies back from Seoul to Manhattan and draws the parade route down Broadway into Union Square, with the Access-A-Ride drop-off and pickup points.',
            location: { center: [-73.9895, 40.7400], zoom: 15.3, pitch: 58, bearing: 30 },
            speed: 7000,
            draw: 'parade',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'unionsquare',
            alignment: 'full',
            valign: 'bottom',
            kicker: 'Union Square, October 18',
            title: 'Inside the festival',
            description: 'Scooters, wheelchairs, and folding chairs filled the plaza in front of the stage. For an afternoon the square was arranged for the bodies that usually have to arrange themselves around the city. I left my recruitment flyer on the information table and met riders and organizations.',
            gallery: [
                { src: 'assets/us-crowd.jpg', alt: 'The Union Square pavilion and tall buildings under a clear sky, with a large crowd blurred in front of the stage, including people on scooters and in wheelchairs.', caption: 'In front of the stage. People are blurred.' },
                { src: 'assets/us-ccsd.jpg', alt: 'A group holding a banner reading CCSD, CUNY Coalition for Students with Disabilities, shown from the shoulders down.', caption: 'CUNY Coalition for Students with Disabilities.' },
                { src: 'assets/us-dot.jpg', alt: 'A blue NYC DOT Safety Education and Outreach tent under a tree, with an office building behind it.', caption: 'NYC DOT’s safety outreach tent.' },
                { src: 'assets/us-flyer.jpg', alt: 'A printed flyer titled Share Your Access-A-Ride Experience on a gray table, beside colorful ink pads and rubber stamps.', caption: 'My recruitment flyer on the information table.' },
                { src: 'assets/us-aarbus.jpg', alt: 'A white Access-A-Ride bus at a Broadway intersection, with pedestrians crossing in front of it. Faces and the plate are blurred.', caption: 'An Access-A-Ride bus on Broadway.' }
            ],
            say: 'Map dives to street level in Union Square, in satellite view, and turns slowly while photos from the festival appear below.',
            location: { center: [-73.9905, 40.7362], zoom: 18.2, pitch: 78, bearing: 200 },
            orbit: 40,
            routes: ['parade'],
            satellite: true,
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'sec-7',
            style: 'accent toc',
            alignment: 'full',
            toc: 7,
            say: 'Section 7 of 8: Counting and riding. The map stays where it was.',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'numbers',
            alignment: 'left',
            valign: 'top',
            kicker: 'How the agency knows',
            title: 'Two ways of counting a ride',
            tags: ['Metrics as knowledge', 'Institutionalized uncertainty'],
            description: 'In February 2024 the MTA said it had “abandoned the industry standard of a 30-minute on time window and adopted the more customer friendly 20 minutes.” Its rider page still tells riders to be prepared to wait up to 30 minutes.',
            stats: [
                { value: '20 min', label: 'how the agency counts a pickup as on time' },
                { value: '30 min', label: 'how long the rider is told to wait' },
                { value: '1 ride', label: 'what the rider actually lives' }
            ],
            description1: 'The agency knows a ride as a share of trips inside a window, summed over a month. From that height a late van is a percentage. From the curb it is minute 25, and the question Mr. J asked: which 10%?',
            description2: 'Frank Knight’s distinction fits here. Across a million trips, delay is a risk the agency can measure. On one morning, for one rider, it is an uncertainty. Each kind of knowledge is true, and each is blind to what the other sees.',
            note: 'MTA press release (February 2024); MTA rider guidance, “Take a trip on Access-A-Ride.”',
            say: 'Map rises to a flat view of New York City, as the agency sees it.',
            location: { center: [-73.94, 40.70], zoom: 9.4, pitch: 0, bearing: 0 },
            speed: 4000,
            routes: ['ride1', 'ride2', 'ride3'],
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'rudin',
            alignment: 'left',
            kicker: 'Zooming out · NYU Rudin Center, 2017',
            title: '6.3 million trips',
            tags: ['Open data', 'Structural reliability'],
            description: 'In 2017 the NYU Rudin Center for Transportation analyzed every Access-A-Ride trip taken in 2015. It was the only analysis of the MTA’s trip data from outside the agency (Kaufman, Simon, &amp; Aboaf, 2017).',
            stats: [
                { value: '6,284,188', label: 'trips in 2015' },
                { value: '45 min', label: 'average trip' },
                { value: '~1 in 4', label: 'trips to or from a medical facility' }
            ],
            description1: 'The circles on the map are the 15 subway stations without step-free access that had the most Access-A-Ride pickups and drop-offs within a quarter mile, priced at $70 a trip. Each one stood for more than $2 million in 2015, and together they came to $37 million. Across all stations without access, the figure was $258 million.',
            description2: 'Read through temporal risk transfer, each circle also counts riders who could not take the train and waited for a van instead. One of them is 96th Street on the Lexington Avenue line, a few blocks from where ride 3 ended.',
            image: 'assets/rudin-census-block.png',
            alt: 'NYU Rudin Center map, Access-A-Ride Activity by Census Block, 2015. Areas are shaded from pale to deep purple by trip activity. The darkest areas cover much of Manhattan from Midtown north through Harlem, large parts of the Bronx, central and eastern Brooklyn, southeast Queens, the Rockaways, and most of Staten Island.',
            caption: '“Access-A-Ride Activity by Census Block,” 2015 trips. Darker purple means more trips. Map: NYU Rudin Center for Transportation (Kaufman, Simon, & Aboaf, 2017).',
            links: [
                { text: 'Read the report', href: 'https://wagner.nyu.edu/impact/research/publications/bringing-innovation-paratransit', alt: true }
            ],
            note: 'The brown circles on our map redraw the report’s station table (p. 21); circle size shows cost. Station access may have changed since 2015.',
            say: 'Map pulls back over Manhattan, Brooklyn, and Queens, with brown circles sized by the cost of Access-A-Ride trips near 15 subway stations without elevators.',
            location: { center: [-73.93, 40.735], zoom: 11.1, pitch: 40, bearing: -15 },
            onChapterEnter: [
                { layer: 'rudin-circles', opacity: 0.75 },
                { layer: 'rudin-labels', opacity: 1 }
            ],
            onChapterExit: [
                { layer: 'rudin-circles', opacity: 0 },
                { layer: 'rudin-labels', opacity: 0 }
            ]
        },
        {
            id: 'ride2',
            alignment: 'right',
            valign: 'bottom',
            kicker: 'Go-along ride 2 of 3 · Mr. J',
            title: 'The DIA meeting to Ridgewood',
            description: 'After the meeting, Mr. J rode from Lower Manhattan to Ridgewood, Queens, by way of Sunnyside. This time the vehicle was a sedan. The vehicle changes from ride to ride, and so does what a rider sees and how they sit.',
            image: 'assets/ride-sedan.jpg',
            alt: 'From the back seat of a sedan: two black front seats, a glass roof, and the street ahead through the windshield.',
            caption: 'Ride 2, from the back seat of a sedan.',
            description1: 'Jain and Lyons (2008) argue that travel time can be a gift: time to rest or think. <em>When the route and the arrival time are not known, can it still be?</em>',
            note: 'Stops are shown at neighborhood level. The line between them is approximate.',
            say: 'Map draws ride 2, from the meeting in Lower Manhattan through the tunnel to Queens, past Sunnyside, to Ridgewood.',
            bounds: [[-74.02, 40.69], [-73.89, 40.725]],
            pitch: 50, bearing: 25,
            draw: 'ride2',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'detour',
            alignment: 'left',
            valign: 'top',
            kicker: 'Uncertainty, part 3',
            title: 'The detour',
            tags: ['Shared routing', 'Structural reliability', 'Riders’ own words'],
            description: 'Rides are shared. One vehicle picks up several riders on overlapping routes, so a short trip can grow long, and the rider does not know the route in advance.',
            quote: {
                text: '“Treat us like a UPS package.”',
                cite: 'Mr. J, go-along ride 1, as the van took a route “not along the way”'
            },
            description1: 'He described one past trip from Brooklyn to Staten Island. The vehicle went to Lower Manhattan first, through the tunnel and back, to pick up another rider. The line on the map follows that story.',
            image: 'assets/ride-shared.jpg',
            alt: 'View from the back row of a minivan: two front seats with passengers seen from behind, the driver’s dashboard, and a road ahead.',
            caption: 'A shared ride, from the back row. Faces are not shown.',
            video: 'assets/traffic.mp4',
            poster: 'assets/traffic-poster.jpg',
            videoLabel: 'A silent 15-second clip through a van window: traffic, a red car, and an ambulance passing on a city street.',
            stats: [
                { value: '50 min', label: 'allowed for a trip under 3 miles' },
                { value: '2 h 35', label: 'allowed for a trip over 14 miles' },
                { value: '15 min', label: 'longer than transit counts as excessive (DOJ, 2022)' }
            ],
            description2: 'Sarah Sharma (2014) writes that some people must recalibrate to other people’s time as a condition of their lives. Drivers do too. He remembered a driver whose day backed up so badly that he radioed in to cancel the rest of his schedule: when one trip runs late, every rider on the list runs late.',
            note: 'Maximum ride times from MTA. The DOJ letter of findings (2022) used 2016-era data. The detour line is drawn from the rider’s account and is approximate.',
            say: 'Map draws a detour from Brooklyn to Lower Manhattan, back through the tunnel, and on to Staten Island.',
            bounds: [[-74.10, 40.59], [-73.96, 40.72]],
            pitch: 45, bearing: -20,
            draw: 'detour',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'crownheights',
            alignment: 'left',
            valign: 'bottom',
            kicker: 'Before ride 3',
            title: 'Crown Heights, at the top of the list',
            tags: ['Open data', 'Shared routing'],
            description: 'In the Rudin Center’s count, Crown Heights North had more Access-A-Ride trips than any other neighborhood in 2015. Ten of the top 20 neighborhoods were in Brooklyn.',
            stats: [
                { value: '230,554', label: 'trips in Crown Heights North, 2015' },
                { value: '53 min', label: 'average shared trip to or from a medical site' },
                { value: '39 min', label: 'the same trips, not shared' }
            ],
            description1: 'Ride 3 started in Crown Heights. It ended at Mount Sinai, one of the hospitals the report names as a high-traffic site. Nearly a quarter of all trips began or ended at a medical facility, and the shared ones took about 14 minutes longer.',
            description2: 'The Kingston–Throop Avenues station, just north, had no elevator in 2015, and the trips near it came to $2.2 million.',
            note: 'Kaufman, Simon, &amp; Aboaf (2017), pp. 5, 8, 10, 21.',
            say: 'Map flies low over Crown Heights, showing the start of ride 3 and the Kingston–Throop station.',
            location: { center: [-73.942, 40.671], zoom: 14.2, pitch: 58, bearing: 25 },
            routes: ['ride3'],
            onChapterEnter: [
                { layer: 'rudin-circles', opacity: 0.75 },
                { layer: 'rudin-labels', opacity: 1 }
            ],
            onChapterExit: [
                { layer: 'rudin-circles', opacity: 0 },
                { layer: 'rudin-labels', opacity: 0 }
            ]
        },
        {
            id: 'ride3',
            alignment: 'right',
            kicker: 'Go-along ride 3 of 3 · Ms. P',
            title: 'Crown Heights to Mount Sinai',
            description: 'The third ride was with a different rider, Ms. P, who uses a power wheelchair and also has neurological disabilities. She rode in a white Ford Transit van with a lift. We went from Crown Heights, across the Brooklyn Bridge and up the FDR Drive, to Mount Sinai on Fifth Avenue.',
            description0: 'Her disability came from long COVID, and she is careful that it is two things at once. It limits how far she can move and how much energy a day holds, and it also affects thinking and sensory processing: she described hearing all sounds at equal volume, with nothing filtered out, and said of the paperwork and the cards that \u201cthe confusion aspect is not insignificant.\u201d The two compound each other on transit. A trip that is physically possible can still be too much to hold in mind, because the system asks her to track which elevator is out, which card to tap, whether to cancel and rebook, and how long she can afford to wait. That is the capacity the illness took, and it is the capacity the service assumes.',
            listTitle: '<strong>The timeline, from her phone and my camera</strong>',
            list: [
                '<strong>Night before, about 9 p.m.</strong> An automated call sets the pickup at 8:55. She had asked for 9:20.',
                '<strong>8:55</strong> The scheduled pickup.',
                '<strong>9:09</strong> The van pulls up, 14 minutes after the scheduled time and still on time by the window.',
                '<strong>9:10–9:11</strong> The lift comes down, the chair rolls on, the lift goes up.',
                '<strong>9:22</strong> Downtown Brooklyn, near the bridge approach.',
                '<strong>9:46</strong> Still on the approach, the bridge ahead.',
                '<strong>10:21</strong> Arrival at Mount Sinai, 72 minutes after pickup, with no other rider on board. She told me afterward that a ride with no mid-route stop is unusual.'
            ],
            image: 'assets/r3-window.jpg',
            alt: 'Through the van’s side window: a concrete highway barrier, parked cars, and a new apartment building with red panels.',
            caption: 'Through the side window, on the way to the bridge.',
            image1: 'assets/ride-bridge.jpg',
            alt1: 'The Brooklyn Bridge tower and downtown buildings seen through a van windshield, with a maintenance sticker at the top left.',
            caption1: 'The bridge ahead, through the windshield, at 9:46.',
            description1: 'About 35 minutes passed between boarding and the bridge, about five kilometers away in a straight line. <em>If the route is not known in advance, what does a rider do with the view?</em> This was the one ride of the three with no detour, and it still ran 72 minutes door to door, almost exactly the 71 minutes ride 1 took with its Upper West Side stop. A rider with no shared route and a rider with one arrived at close to the same clock. Google Maps puts this same Crown Heights-to-Mount-Sinai trip at 40 minutes to an hour by car; the ride ran twelve minutes past the long end of that range, with no stop along the way to explain it.',
            description2: 'A shared van is also a shared room. Ms. P is immunocompromised, and masks are no longer required on these vehicles: \u201cthat technically makes this inaccessible,\u201d she said, in a small space with several passengers and little ventilation. She carries spare masks on her chair to offer to whoever rides with her, and she was precise about what offering costs: \u201cit\u2019s a level of uncomfortable labor that some days I\u2019m just not up to the ask.\u201d The requirement went away and the asking became hers. The same closeness cuts the other way too. When another wheelchair user rides across from her, the two of them usually have a moment \u2014 \u201cwe\u2019re in it together, sister.\u201d',
            note: 'Stops are shown at neighborhood level. The line between them is approximate.',
            say: 'Map draws ride 3, from Crown Heights across the Brooklyn Bridge and up the FDR Drive to Fifth Avenue.',
            bounds: [[-74.01, 40.655], [-73.93, 40.795]],
            pitch: 50, bearing: -25,
            draw: 'ride3',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'lottery',
            alignment: 'center',
            valign: 'top',
            kicker: 'Ride 3 · Uncertainty, part 4',
            title: 'The algorithm lottery',
            tags: ['Booking cutoff', 'Temporal buffering', 'Institutionalized uncertainty'],
            description: 'Ms. P books in the app the day before. She asked for a 9:20 pickup, thinking that even if the van came half an hour late she would still reach her appointment. The night before, an automated call gave her 8:55.',
            list: [
                'After 5 p.m., the time cannot really be changed. She would have to cancel and rebook, and booking is closed.',
                'Some agents will try rebooking a few times to get a better time, which she called an “algorithm lottery.” Most days she cannot afford the risk.',
                'If she books by arrival time instead, a doctor’s appointment at 11 can bring a pickup before 8, “getting up much earlier than my body should.”',
                'A cancellation within two hours of the window, or a no-show, is a mark against her. Too many, and the service can be taken away.',
                'Her metaphor turns out to be literal in one place. Access-A-Ride runs an on-demand pilot that lets a rider call a car the same day, but riders are invited into it rather than applying, and the last published phase covered about 1,600 people out of roughly 195,000 registrants. Everyone else books by five.',
                'Even a trip that books cleanly is its own lottery once the vehicle shows up. Trips are delivered by private companies under contract, and what a ride is like varies, case by case, with whichever company and driver arrive: how the driver treats the rider, and whether he knows how to secure a chair. The same booking can come out two different ways on two different days, and which one is not something a rider can plan around.'
            ],
            quote: {
                text: '“There’s not a lot of respect for our time.”',
                cite: 'Ms. P, go-along ride 3, on the assumption that disabled riders do not have to be anywhere on time'
            },
            description1: 'Getting on the service took its own work: an in-person interview, proof that the disability is permanent, a probationary first year, then a photo card. She carries one card for Access-A-Ride and another for reduced fares on buses and subways, and said the confusion is not small for riders with cognitive or neurological disabilities.',
            description2: 'This is temporal risk transfer at the booking stage. The system sets the time and keeps it fixed after 5 p.m. The rider plans around every variable: early, late, a call or no call, other riders on board.',
            note: 'Paraphrased from go-along ride 3, except the quotes. Quotes are from an automatic transcript; check them against the recording.',
            say: 'Map turns slowly over Crown Heights, where ride 3 began.',
            location: { center: [-73.945, 40.670], zoom: 15, pitch: 60, bearing: -40 },
            routes: ['ride3'],
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'lift',
            alignment: 'right',
            valign: 'top',
            kicker: 'Ride 3 · Waiting, part 3',
            title: 'Securement',
            tags: ['Scripted body', 'Choreography', 'Interactional consistency', 'Infrastructural simulacrum of crip time'],
            description: 'For a wheelchair user, getting on is its own step. The lift comes down, the chair rolls on, the lift goes up, and the driver straps the chair to the floor. On-time numbers measure when the vehicle arrives, not how long boarding takes.',
            video: 'assets/lift.mp4',
            poster: 'assets/lift-poster.jpg',
            videoLabel: 'A silent 15-second clip of a driver lowering a yellow wheelchair lift at the back of a white van in a parking lot.',
            image: 'assets/r3-lift-inside.jpg',
            alt: 'From inside the van, looking back: the yellow lift platform rising at the open rear doors, with a rider in a power wheelchair on it, seen from the shoulders down.',
            caption: 'The lift, seen from inside the van.',
            image1: 'assets/r3-securement.jpg',
            alt1: 'The van floor during securement: a strap with a metal hook runs from a floor track to the wheels of a power wheelchair, beside the driver’s jeans and sneakers.',
            caption1: 'Securement: a strap from the floor track to the chair.',
            image2: 'assets/ride-driver.jpg',
            alt2: 'A driver’s gloved hands on the steering wheel of a Ford van, seen past a seat belt anchor, with the street ahead blurred.',
            caption2: 'The driver’s hands, from the passenger side. The street ahead is blurred.',
            description1: 'O’Connor describes glassblowing teams as a “choreography of production.” Securement is a choreography too, between driver and rider, and it works only when both know the steps. Mr. J told me it often goes wrong in for-hire cars: some drivers do not know how to secure a chair or a rider, and he has ridden next to people who were not secured at all.',
            description2: 'Ellen Samuels (2017) describes crip time as broken time and grief time, generated in the body. Access-A-Ride produces the same dislocation from outside: open-ended readiness in the window, routes set for cost, a missed ride recorded as a private loss. I call this an <em>infrastructural simulacrum of crip time</em>. The vehicle also assumes a body, a <em>scripted body</em> (Akrich, 1992), and when the driver does not know how to secure it, the gap falls on the rider. Mia Mingus’s “access intimacy” names the other side: moments when a driver simply gets what a rider needs.',
            note: 'Silent clip and photos, all from ride 3. Faces are not shown.',
            say: 'Map flies low over Fifth Avenue at the end of ride 3, beside Central Park.',
            location: { center: [-73.9563, 40.7863], zoom: 15.8, pitch: 65, bearing: 120 },
            routes: ['ride3'],
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'sec-8',
            style: 'accent toc',
            alignment: 'full',
            toc: 8,
            say: 'Section 8 of 8: How we know what we know. The map stays where it was.',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'knowing',
            alignment: 'right',
            valign: 'bottom',
            kicker: 'How we know what we know',
            title: 'Four ways of knowing a ride',
            tags: ['Situated knowledge', 'Infrastructure'],
            description: 'By the end of the semester I had four different records of the same rides, and they did not agree.',
            pairs: [
                { rule: 'The agency', detail: 'Metrics and windows', labor: 'A share of pickups inside 20 or 30 minutes. Exact, aggregated, and silent about the morning.' },
                { rule: 'The archive', detail: 'Trip data and reports', labor: 'The Rudin Center’s 6.3 million trips. Shows where demand piles up, and nothing about what waiting feels like.' },
                { rule: 'The riders', detail: 'Bodies, phones, habits', labor: 'Buffers, tricks, an “algorithm lottery.” Theories built from repeated trips with a system they cannot see.' },
                { rule: 'The ethnographer', detail: 'Jottings, recordings, GPS', labor: 'My notes, my camera, my memory. Close to the ride, and partial in its own ways.' }
            ],
            pairsHead: ['Who knows', 'What that knowledge sees'],
            description1: 'Susan Leigh Star wrote that infrastructure becomes visible upon breakdown. For riders, Access-A-Ride is never invisible. They know it from inside its breakdowns, and their knowledge is as much evidence as the agency’s numbers.',
            say: 'Map pulls back to show all three rides at once.',
            location: { center: [-73.93, 40.735], zoom: 10.9, pitch: 45, bearing: 30 },
            routes: ['ride1', 'ride2', 'ride3'],
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'metadata',
            style: 'soft',
            alignment: 'left',
            kicker: 'How we know what we know',
            title: 'What my phone remembered',
            tags: ['Fieldnote evidence', 'Data are made'],
            description: 'I drew the routes on this map three times. Each version was corrected by a different kind of record.',
            ordered: [
                '<strong>The transcript.</strong> A navigation voice on my recording said “exit 14 toward East 96th Street.” I drew ride 1’s shared stop on the East Side. That voice turned out to belong to a different ride.',
                '<strong>The metadata.</strong> The GPS stamps on my videos put the stop at the 96th Street station on the West Side. They also put us in Long Island City around 12:30. We never went there. The phone had recorded a wrong location, and I drew it anyway until I checked with my own memory.',
                '<strong>Memory.</strong> My own memory added what the stamps missed, that the van crossed Central Park and then crossed it back, and corrected what they got wrong.'
            ],
            description1: 'Photos sent through chat had lost their time stamps, so I ordered them by the file numbers my phone gave them. The record was not raw. It was made by my phone, my apps, and my choices, the way Lisa Gitelman argues all data are made.',
            description2: 'None of the three records was complete alone. Together they let me check each other, which is what Sanjek means by fieldnote evidence, and what the agency’s single metric cannot do for itself.',
            say: 'Satellite view of Central Park, where ride 1 crossed and crossed back.',
            location: { center: [-73.966, 40.785], zoom: 14.2, pitch: 0, bearing: 0 },
            routes: ['ride1'],
            satellite: true,
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'privacy',
            style: 'soft',
            alignment: 'right',
            valign: 'top',
            kicker: 'How we know what we know',
            title: 'What the map should not show',
            tags: ['Ethics', 'Counter-mapping'],
            description: 'My phone knew exactly where each ride began. This map does not. Pickups are shown as neighborhoods, riders go by initials, and disabilities are described in general terms.',
            description1: 'The same precision that makes a system legible can make a person findable. A pickup point repeated across trips is close to a home address, and a disability named alongside a life history is close to a name. Choosing a coarser scale is a choice about what kind of knowledge this page claims.',
            description2: 'Aimi Hamraie’s work on mapping access treats the map as a political instrument, not a neutral picture. Here the instrument has to protect the people who made the knowledge possible.',
            note: 'The AAA and ASA codes of ethics, from the September 24 readings, frame these choices.',
            say: 'Map looks straight down on Crown Heights, at the scale of a neighborhood rather than an address.',
            location: { center: [-73.945, 40.670], zoom: 13.2, pitch: 0, bearing: 0 },
            routes: ['ride3'],
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'learned',
            alignment: 'full',
            valign: 'bottom',
            listLayout: 'columns',
            kicker: 'What I learned',
            title: 'Waiting is full',
            tags: ['Go-along', 'Folk theories', 'Caught'],
            list: [
                '<strong>Waiting is not empty time.</strong> From outside, a rider on a curb is doing nothing. Riding along, I saw the work: watching the app, judging the window, padding the schedule, calling dispatch. It shows only if you wait with someone.',
                '<strong>Riders are theorists.</strong> “Which 10%,” “a UPS package,” “the algorithm lottery.” These are working theories of a scheduling system no rider can see, close to what Taina Bucher calls the algorithmic imaginary. I treat them as knowledge, not as complaints.',
                '<strong>I was caught.</strong> I could not watch from nowhere. Mr. J made me a student, Ms. P made me a witness to her morning, and the drivers made me a passenger. Each position let me see some things and not others.',
                '<strong>Small rules carry big theories.</strong> A 5 p.m. cutoff and a 30-minute window look like logistics. Riding with people showed me they are where a system decides whose time can wait.'
            ],
            description1: 'For me as a critical policy student interested in STS, the lesson is about method as much as content. What we can know about an infrastructure depends on where we stand in it, and on whether we are willing to wait.',
            say: 'Map pulls back over the city and turns slowly, showing all three rides.',
            location: { center: [-73.94, 40.73], zoom: 11, pitch: 55, bearing: -25 },
            routes: ['ride1', 'ride2', 'ride3'],
            onChapterEnter: [],
            onChapterExit: []
        },
                {
            id: 'bands',
            alignment: 'full',
            kicker: 'The agency\u2019s own count',
            title: 'Where the two clocks disagree',
            description: '<svg viewBox="0 0 760 300" width="100%" role="img" aria-label="Monthly share of Access-A-Ride pickups within 15, 20 and 30 minutes of the promised time, January 2022 to September 2026. The gap between the 20-minute and 30-minute shares is shaded." style="display:block;height:auto;max-width:100%;margin:2px 0 10px;font-family:inherit"><line x1="46" x2="746" y1="243.3" y2="243.3" stroke="#e3dcde" stroke-width="1"/><line x1="46" x2="746" y1="186.5" y2="186.5" stroke="#e3dcde" stroke-width="1"/><line x1="46" x2="746" y1="129.6" y2="129.6" stroke="#e3dcde" stroke-width="1"/><line x1="46" x2="746" y1="72.8" y2="72.8" stroke="#e3dcde" stroke-width="1"/><line x1="46" x2="746" y1="16.0" y2="16.0" stroke="#e3dcde" stroke-width="1"/><path d="M46.0 60.9 L58.5 89.9 L71.0 96.2 L83.5 85.3 L96.0 107.4 L108.5 101.7 L121.0 76.5 L133.5 80.1 L146.0 115.2 L158.5 91.0 L171.0 83.7 L183.5 76.5 L196.0 55.5 L208.5 62.0 L221.0 80.1 L233.5 75.8 L246.0 94.6 L258.5 85.1 L271.0 72.1 L283.5 73.5 L296.0 103.7 L308.5 91.9 L321.0 77.1 L333.5 69.6 L346.0 53.7 L358.5 61.1 L371.0 59.6 L383.5 52.8 L396.0 60.9 L408.5 57.6 L421.0 45.7 L433.5 46.6 L446.0 65.8 L458.5 54.4 L471.0 54.3 L483.5 64.0 L496.0 39.9 L508.5 40.2 L521.0 42.1 L533.5 43.0 L546.0 55.2 L558.5 53.6 L571.0 47.6 L583.5 44.2 L596.0 64.4 L608.5 59.6 L621.0 60.1 L633.5 67.1 L646.0 65.8 L658.5 87.1 L671.0 87.7 L683.5 66.9 L696.0 89.9 L708.5 86.0 L721.0 55.3 L733.5 53.6 L746.0 76.8 L746.0 164.2 L733.5 121.8 L721.0 124.2 L708.5 179.0 L696.0 181.5 L683.5 138.5 L671.0 167.6 L658.5 169.0 L646.0 130.1 L633.5 135.7 L621.0 122.7 L608.5 125.8 L596.0 136.0 L583.5 92.6 L571.0 98.0 L558.5 107.7 L546.0 110.8 L533.5 88.3 L521.0 85.7 L508.5 81.6 L496.0 81.5 L483.5 122.8 L471.0 104.1 L458.5 104.5 L446.0 123.8 L433.5 89.1 L421.0 88.8 L408.5 110.5 L396.0 118.0 L383.5 103.3 L371.0 116.8 L358.5 117.8 L346.0 112.7 L333.5 136.1 L321.0 151.6 L308.5 168.0 L296.0 205.1 L283.5 154.0 L271.0 152.6 L258.5 160.3 L246.0 183.7 L233.5 154.6 L221.0 165.3 L208.5 133.7 L196.0 125.0 L183.5 165.4 L171.0 176.8 L158.5 189.0 L146.0 222.0 L133.5 167.7 L121.0 164.1 L108.5 205.1 L96.0 208.2 L83.5 174.9 L71.0 205.9 L58.5 185.7 L46.0 134.8 Z" fill="#4C1130" fill-opacity=".13"/><path d="M46.0 176.3 L58.5 236.2 L71.0 253.3 L83.5 231.2 L96.0 272.3 L108.5 258.2 L121.0 210.1 L133.5 213.5 L146.0 273.8 L158.5 242.6 L171.0 232.7 L183.5 209.8 L196.0 164.0 L208.5 176.5 L221.0 214.1 L233.5 202.5 L246.0 251.8 L258.5 223.4 L271.0 203.3 L283.5 201.8 L296.0 256.5 L308.5 230.9 L321.0 211.9 L333.5 191.5 L346.0 167.4 L358.5 184.4 L371.0 178.7 L383.5 155.3 L396.0 175.4 L408.5 160.7 L421.0 132.6 L433.5 131.7 L446.0 175.7 L458.5 152.5 L471.0 149.6 L483.5 175.1 L496.0 124.4 L508.5 122.9 L521.0 128.6 L533.5 132.9 L546.0 163.6 L558.5 160.7 L571.0 148.8 L583.5 143.4 L596.0 203.5 L608.5 189.3 L621.0 183.3 L633.5 199.6 L646.0 189.0 L658.5 239.7 L671.0 235.5 L683.5 201.2 L696.0 255.7 L708.5 256.0 L721.0 185.9 L733.5 182.9 L746.0 235.8" fill="none" stroke="#9A5B13" stroke-width="1.4" stroke-opacity=".85"/><path d="M46.0 134.8 L58.5 185.7 L71.0 205.9 L83.5 174.9 L96.0 208.2 L108.5 205.1 L121.0 164.1 L133.5 167.7 L146.0 222.0 L158.5 189.0 L171.0 176.8 L183.5 165.4 L196.0 125.0 L208.5 133.7 L221.0 165.3 L233.5 154.6 L246.0 183.7 L258.5 160.3 L271.0 152.6 L283.5 154.0 L296.0 205.1 L308.5 168.0 L321.0 151.6 L333.5 136.1 L346.0 112.7 L358.5 117.8 L371.0 116.8 L383.5 103.3 L396.0 118.0 L408.5 110.5 L421.0 88.8 L433.5 89.1 L446.0 123.8 L458.5 104.5 L471.0 104.1 L483.5 122.8 L496.0 81.5 L508.5 81.6 L521.0 85.7 L533.5 88.3 L546.0 110.8 L558.5 107.7 L571.0 98.0 L583.5 92.6 L596.0 136.0 L608.5 125.8 L621.0 122.7 L633.5 135.7 L646.0 130.1 L658.5 169.0 L671.0 167.6 L683.5 138.5 L696.0 181.5 L708.5 179.0 L721.0 124.2 L733.5 121.8 L746.0 164.2" fill="none" stroke="#4C1130" stroke-width="1.6" stroke-dasharray="5 3"/><path d="M46.0 60.9 L58.5 89.9 L71.0 96.2 L83.5 85.3 L96.0 107.4 L108.5 101.7 L121.0 76.5 L133.5 80.1 L146.0 115.2 L158.5 91.0 L171.0 83.7 L183.5 76.5 L196.0 55.5 L208.5 62.0 L221.0 80.1 L233.5 75.8 L246.0 94.6 L258.5 85.1 L271.0 72.1 L283.5 73.5 L296.0 103.7 L308.5 91.9 L321.0 77.1 L333.5 69.6 L346.0 53.7 L358.5 61.1 L371.0 59.6 L383.5 52.8 L396.0 60.9 L408.5 57.6 L421.0 45.7 L433.5 46.6 L446.0 65.8 L458.5 54.4 L471.0 54.3 L483.5 64.0 L496.0 39.9 L508.5 40.2 L521.0 42.1 L533.5 43.0 L546.0 55.2 L558.5 53.6 L571.0 47.6 L583.5 44.2 L596.0 64.4 L608.5 59.6 L621.0 60.1 L633.5 67.1 L646.0 65.8 L658.5 87.1 L671.0 87.7 L683.5 66.9 L696.0 89.9 L708.5 86.0 L721.0 55.3 L733.5 53.6 L746.0 76.8" fill="none" stroke="#4C1130" stroke-width="2.2"/><circle cx="746.0" cy="76.8" r="3.4" fill="#4C1130"/><circle cx="746.0" cy="164.2" r="3.4" fill="#4C1130"/><circle cx="746.0" cy="235.8" r="3" fill="#9A5B13"/><g class="chart-labels-d"><text x="38" y="247.3" text-anchor="end" font-size="11" fill="#8a8085">80%</text><text x="38" y="190.5" text-anchor="end" font-size="11" fill="#8a8085">85%</text><text x="38" y="133.6" text-anchor="end" font-size="11" fill="#8a8085">90%</text><text x="38" y="76.8" text-anchor="end" font-size="11" fill="#8a8085">95%</text><text x="38" y="20.0" text-anchor="end" font-size="11" fill="#8a8085">100%</text><text x="736.0" y="65.8" text-anchor="end" font-size="12" font-weight="700" fill="#4C1130" paint-order="stroke" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round">within 30 min &#183; 94.7%</text><text x="736.0" y="153.2" text-anchor="end" font-size="12" font-weight="700" fill="#4C1130" paint-order="stroke" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round">within 20 min &#183; 87.0%</text><text x="736.0" y="254.8" text-anchor="end" font-size="12" fill="#9A5B13" paint-order="stroke" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round">within 15 min &#183; 80.7%</text><text x="46.0" y="288" text-anchor="middle" font-size="11" fill="#8a8085">2022</text><text x="196.0" y="288" text-anchor="middle" font-size="11" fill="#8a8085">2023</text><text x="346.0" y="288" text-anchor="middle" font-size="11" fill="#8a8085">2024</text><text x="496.0" y="288" text-anchor="middle" font-size="11" fill="#8a8085">2025</text><text x="646.0" y="288" text-anchor="middle" font-size="11" fill="#8a8085">2026</text></g><g class="chart-labels-m"><text x="40" y="247.3" text-anchor="end" font-size="18" fill="#8a8085">80</text><text x="40" y="190.5" text-anchor="end" font-size="18" fill="#8a8085">85</text><text x="40" y="133.6" text-anchor="end" font-size="18" fill="#8a8085">90</text><text x="40" y="76.8" text-anchor="end" font-size="18" fill="#8a8085">95</text><text x="40" y="20.0" text-anchor="end" font-size="18" fill="#8a8085">100</text><text x="736.0" y="65.8" text-anchor="end" font-size="25" font-weight="700" fill="#4C1130" paint-order="stroke" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round">within 30 min &#183; 94.7%</text><text x="736.0" y="153.2" text-anchor="end" font-size="25" font-weight="700" fill="#4C1130" paint-order="stroke" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round">within 20 min &#183; 87.0%</text><text x="736.0" y="254.8" text-anchor="end" font-size="23" fill="#9A5B13" paint-order="stroke" stroke="#ffffff" stroke-width="3.5" stroke-linejoin="round">within 15 min &#183; 80.7%</text><text x="46.0" y="288" text-anchor="middle" font-size="23" fill="#8a8085">2022</text><text x="196.0" y="288" text-anchor="middle" font-size="23" fill="#8a8085">2023</text><text x="346.0" y="288" text-anchor="middle" font-size="23" fill="#8a8085">2024</text><text x="496.0" y="288" text-anchor="middle" font-size="23" fill="#8a8085">2025</text><text x="646.0" y="288" text-anchor="middle" font-size="23" fill="#8a8085">2026</text></g></svg>',
            description1: 'Every month the MTA publishes how many pickups it made within fifteen, twenty and thirty minutes of the promised time. Plotted together, the three lines are the same service counted three ways, and the shaded band between twenty and thirty minutes is the space this project is about: a van that arrives there is late by the measure the agency reports and on time by the rule the rider is held to.',
            description2: 'In September 2026 the band held 72,500 trips. Across the first nine months of 2026 it held about 558,000, with a further 412,000 arriving after the thirty-minute mark. The band has also been widening: it averaged 4.8 points in 2025 and 6.9 points in 2026, as monthly trips grew from about 693,000 to about 943,000. Improvement and strain are both in the same chart. What the chart cannot show is the planning this produces at the other end. Running 1.16 million paratransit trips in Denver through the reliability indices highway engineers use, Misra and colleagues found that riders had to allow about three hours to arrive on time for trips a car would make in twenty to thirty minutes.',
            note: 'Monthly pickup shares, October 2016 to September 2026; the 20-minute series begins in October 2021. Denver figures: Misra et al. (2025). Counts are the MTA\u2019s own and are not independently audited, and the board\u2019s monthly figure for the primary carrier runs slightly above the all-service share plotted here.',
            say: 'Map holds still and dark while the chart does the talking.',
            location: { center: [-73.95, 40.72], zoom: 10.2, pitch: 0, bearing: 0 },
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'measures',
            alignment: 'full',
            kicker: 'What follows · Policy implications',
            title: 'Four things that would change the arithmetic',
            description: 'These do not follow from three rides; three rides cannot evaluate a service. They follow from one point the rides made visible: the metric records what the institution did, and the morning is something people accomplish together. If the morning is to count, someone has to measure it.',
            stats: [
                { value: '$3.00', label: 'fare per trip, the same as the subway' },
                { value: '~$78', label: 'MTA operating cost per trip, 2026' },
                { value: '4–5 hours', label: 'of Mr. J’s day for a thirty-minute appointment' }
            ],
            listLayout: 'columns',
            list: [
                '<span class="pi-icon"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="16" cy="18" r="10"/><path d="M16 18v-6M16 18l4 3M13 4h6M16 4v4"/></svg></span><strong>Measure the morning, not the arrival</strong><span class="pi-row"><em>Now</em>On-time performance starts when the van pulls up.</span><span class="pi-row"><em>Instead</em>Report door-to-door time, and its tail rather than its average.</span><span class="pi-why">Subways and buses already have Customer Journey Time Performance, “a more representative measure of the overall rider experience.” Paratransit has no equivalent.</span>',
                '<span class="pi-icon"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h9l6 7M4 23h9l6-7h9"/><path d="M24 12l4 4-4 4"/></svg></span><strong>Make the two numbers one</strong><span class="pi-row"><em>Now</em>The agency grades itself at 20 minutes; riders wait, and are counted as no-shows, against 30.</span><span class="pi-row"><em>Instead</em>One figure for both the obligation and the measure.</span><span class="pi-why">Whatever the number, a rider should not be held to a longer window than the one the agency reports.</span>',
                '<span class="pi-icon"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="7" width="22" height="20" rx="1"/><path d="M5 13h22M11 4v6M21 4v6M12 20h8M17 17l3 3-3 3"/></svg></span><strong>Move the cutoff, free the destination</strong><span class="pi-row"><em>Now</em>Booking closes at 5 p.m., and a new destination means cancel and rebook.</span><span class="pi-row"><em>Instead</em>An 11:59 p.m. cutoff, as advocates ask, and destination changes without rebooking.</span><span class="pi-why">A deadline is a decision, and this one is made every afternoon on the rider’s behalf.</span>',
                '<span class="pi-icon"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h16v24l-3-2-2.5 2-2.5-2-2.5 2-2.5-2L8 28z"/><path d="M12 11h8M12 16h8M12 21h5"/></svg></span><strong>Repay quickly, and explain how</strong><span class="pi-row"><em>Now</em>Three months to be repaid, and a process one rider gave up on.</span><span class="pi-row"><em>Instead</em>A short form and a fast payment.</span><span class="pi-why">Today the taxi workaround belongs to riders who can carry the cost and who were told the trick. It should be a right, not a skill.</span>'
            ],
            description1: '<span class="callout">None of this requires more vehicles. Each change moves a small amount of uncertainty back across the line, from the rider to the system that produced it.</span>',
            description2: 'The fair objection is the first two numbers: a door-to-door ride for three dollars is already a bargain. The third is my answer. The fare is not the price, and Mr. J’s hours appear in nobody’s budget. The subsidy is also high because the rest of the system is not accessible: roughly a third of subway stations have elevators, and the court-approved target for 95 percent is 2055. Paratransit carries what the stations cannot. I can see the line at all only because I spent three mornings on the rider’s side of it, where the waiting is done with other people.',
            note: 'Fare: $3.00 from 4 January 2026, the same as the subway and local bus. Cost per trip: MTA policy brief on paratransit ridership and the budget, which gives an average operating cost of about $78 per trip in 2026 and a 2025 paratransit budget of $855 million. Customer Journey Time Performance: MTA subway and bus performance reporting.',
            say: 'Map holds the whole city, still, while the four points go by.',
            location: { center: [-73.95, 40.72], zoom: 10.4, pitch: 0, bearing: 0 },
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'questions',
            style: 'soft',
            alignment: 'left',
            kicker: 'What I am still asking',
            title: 'Open questions',
            ordered: [
                'How do riders build knowledge about a system they cannot see, and how does it travel between them?',
                'When the agency’s record and the rider’s record disagree, which one counts, and for whom?',
                'What would it take for riders’ own measures of waiting to enter the official record?',
                'How does the knowledge change with the vehicle, the neighborhood, and the body riding in it?'
            ],
            description: 'Held open on purpose. The semester changed my questions from what riders experience to how their knowledge is made and whether it counts. The next card says how far this fieldwork gets with each one.',
            say: 'Map pulls back over the five boroughs.',
            location: { center: [-73.93, 40.70], zoom: 9.9, pitch: 30, bearing: 20 },
            routes: ['ride1', 'ride2', 'ride3'],
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'answers',
            style: 'soft',
            alignment: 'full',
            valign: 'bottom',
            kicker: 'Partial answers',
            title: 'What I can say so far',
            tags: ['Three rides', 'Two riders', 'One semester'],
            description: 'Three rides with two riders and three interviews cannot settle these questions. They do give each one a first answer, grounded in something I saw.',
            pairsHead: ['The question', 'What this fieldwork shows'],
            pairs: [
                { rule: 'How riders build knowledge', detail: 'about a system they cannot see', labor: 'By riding it repeatedly and testing it. Mr. J books by appointment time because “you’re more likely to be on time,” and pads every trip. Ms. P weighs rebooking as an “algorithm lottery.” The knowledge is named and passed on: tricks, UPS package, which 10%.' },
                { rule: 'Which record counts', detail: 'when the agency and the rider disagree', labor: 'The agency’s does, because it is the one written down. A van 25 minutes late is on time by one MTA number and late by another, while the rider has no recourse yet. Only the rider’s record holds the hour and a half of being early.' },
                { rule: 'What it would take', detail: 'for riders’ measures to count', labor: 'A measure that starts when the rider has to be ready and ends at the door, counting boarding and securement. Nothing in the current metrics covers the lift, the straps, or the eligibility trips before the first ride.' },
                { rule: 'How knowledge changes', detail: 'with vehicle, neighborhood, and body', labor: 'Completely. A minivan with its ramp under a spare tire, a sedan, a lift van: each asks something different of the body riding in it. A park pickup takes phone calls a front door would not. What a rider knows is learned from the vehicles and streets they get.' }
            ],
            description1: 'Each answer is partial in the same way: it comes from two riders, on three mornings, in one semester. That is the limit, and it is also the point. This kind of knowledge is made in particular vehicles, on particular curbs, by particular bodies.',
            links: [
                { text: 'Open the slides', href: '#' },
                { text: 'Works cited', href: '#references', alt: true }
            ],
            say: 'Map pulls back over the five boroughs with all three rides shown.',
            location: { center: [-73.96, 40.73], zoom: 10.4, pitch: 35, bearing: -15 },
            routes: ['ride1', 'ride2', 'ride3'],
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'validity',
            style: 'soft',
            alignment: 'left',
            kicker: 'How to read this map',
            title: 'Three checks',
            tags: ['Ethnographic validity'],
            pairsHead: ['Sanjek’s canon', 'On this page'],
            description: 'Roger Sanjek proposes three canons for judging ethnographic validity: theoretical candor, the ethnographer’s path, and fieldnote evidence. This page tries to meet each one.',
            pairs: [
                { rule: 'Theoretical candor', detail: 'Say what theory you brought', labor: 'Temporal risk transfer and experiential stability came from my earlier work. I named them before the rides, and the tags show where each one is used.' },
                { rule: 'The ethnographer’s path', detail: 'Show how you got there', labor: 'A social worker first, then organizations, a meeting, and a parade, then three rides with two riders, Mr. J and Ms. P.' },
                { rule: 'Fieldnote evidence', detail: 'Show the record', labor: 'Jottings, recordings, and photos. Quotes are checked against recordings. Riders go by initials, and the social worker’s case stays at borough level.' }
            ],
            note: 'Sanjek, “On Ethnographic Validity,” in <em>Fieldnotes: The Makings of Anthropology</em> (1990).',
            say: 'Map pulls back to show the organizations and all three rides.',
            location: { center: [-73.94, 40.725], zoom: 10.7, pitch: 40, bearing: 10 },
            routes: ['ride1', 'ride2', 'ride3'],
            onChapterEnter: [
                { layer: 'places-circle', opacity: 1 },
                { layer: 'places-label', opacity: 1 }
            ],
            onChapterExit: [
                { layer: 'places-circle', opacity: 0 },
                { layer: 'places-label', opacity: 0 }
            ]
        },
        {
            id: 'references',
            alignment: 'left',
            kicker: 'Reading list',
            title: 'Works cited',
            refs: [
                'Akrich, M. (1992). The de-scription of technical objects. In W. Bijker &amp; J. Law (Eds.), <em>Shaping technology/building society</em>. MIT Press.',
                'Auyero, J. (2012). <em>Patients of the state</em>. Duke University Press.',
                'Bissell, D. (2007). Animating suspension: Waiting for mobilities. <em>Mobilities, 2</em>(2), 277–298.',
                'Bourdieu, P. (2000). <em>Pascalian meditations</em>. Stanford University Press.',
                'Brut America. (2022, November 2). <em>How wheelchair friendly is New York’s subway system really?</em> [Video]. YouTube.',
                'Bucher, T. (2017). The algorithmic imaginary: Exploring the ordinary affects of Facebook algorithms. <em>Information, Communication &amp; Society, 20</em>(1), 30–44.',
                'Cooper, E., &amp; Pratten, D. (Eds.). (2015). <em>Ethnographies of uncertainty in Africa</em>. Palgrave Macmillan.',
                'Emerson, R. M., Fretz, R. I., &amp; Shaw, L. L. (2011). <em>Writing ethnographic fieldnotes</em> (2nd ed.). University of Chicago Press.',
                'Favret-Saada, J. (1980). <em>Deadly words: Witchcraft in the Bocage</em>. Cambridge University Press.',
                'Gitelman, L. (Ed.). (2013). <em>“Raw data” is an oxymoron</em>. MIT Press.',
                'Guyer, J. I. (2007). Prophecy and the near future. <em>American Ethnologist, 34</em>(3), 409–421.',
                'Hamraie, A. (2018). Mapping access: Digital humanities, disability justice, and sociospatial practice. <em>American Quarterly, 70</em>(3), 455–482.',
                'Jackson, J. L., Jr. (2001). <em>Harlemworld: Doing race and class in contemporary Black America</em>. University of Chicago Press.',
                'Jain, J., &amp; Lyons, G. (2008). The gift of travel time. <em>Journal of Transport Geography, 16</em>(2), 81–89.',
                'Janeja, M. K., &amp; Bandak, A. (Eds.). (2018). <em>Ethnographies of waiting</em>. Bloomsbury.',
                'Kafer, A. (2013). <em>Feminist, queer, crip</em>. Indiana University Press.',
                'Kang, Y.-J. (2026). The politics of waiting: Accessible transit and the temporal governance of mobility in New York City. Paper presented at 4S 2026, Toronto.',
                'Kang, Y.-J. (2027). Experiential stability and mobility justice: A qualitative study of accessibility and uncertainty in the Seoul Metropolitan Area. <em>Journal of Transport &amp; Health, 52</em>, 102455.',
                'Kaufman, S., Simon, J., &amp; Aboaf, C. H. (2017). <em>Bringing innovation to paratransit</em>. NYU Rudin Center for Transportation.',
                'Knight, F. H. (1921). <em>Risk, uncertainty and profit</em>. Houghton Mifflin.',
                'Kusenbach, M. (2003). Street phenomenology: The go-along as ethnographic research tool. <em>Ethnography, 4</em>(3), 455–485.',
                'Lee, J., &amp; Lee, S. (2023). Call taxi usage and waiting time for the mobility disabled in Seoul. <em>Journal of Korea Planning Association, 58</em>(1).',
                'Mingus, M. (2011). Access intimacy: The missing link. <em>Leaving Evidence</em>.',
                'Herd, P., &amp; Moynihan, D. (2025). Administrative burdens in the social safety net. <em>Journal of Economic Perspectives, 39</em>(1), 129\u2013150.',
                'Misra, A., Marshall, W., O\u2019Sullivan, L., Wagner, M., &amp; Shirgaokar, M. (2025). Estimating uncertainty and misery (index) of the paratransit experience. <em>Transportation Research Interdisciplinary Perspectives, 30</em>, 101347.',
                'Moynihan, D., Herd, P., &amp; Harvey, H. (2015). Administrative burden. <em>Journal of Public Administration Research and Theory, 25</em>(1).',
                'Murray, J. (2017). A systems analysis of Access-A-Ride. <em>Journal of Transport &amp; Health, 6</em>.',
                'New York State Open Data. (2023, 2024). MTA paratransit on-time pickup data, October 2016 to September 2026.',
                'NYC Comptroller. (2018). <em>Service denied: Accessibility and the New York City subway system</em>.',
                'NYC Mayor’s Office for People with Disabilities. (2025). <em>AccessibleNYC 2025</em>.',
                'O’Connor, E. E. (2025). <em>Fire craft: Art, body, and world among glassblowers</em>. Columbia University Press.',
                'Samuels, E. (2017). Six ways of looking at crip time. <em>Disability Studies Quarterly, 37</em>(3).',
                'Sanjek, R. (Ed.). (1990). <em>Fieldnotes: The makings of anthropology</em>. Cornell University Press.',
                'Schwartz, B. (1974). Waiting, exchange, and power. <em>American Journal of Sociology, 79</em>(4), 841–870.',
                'Sharma, S. (2014). <em>In the meantime</em>. Duke University Press.',
                'Sheller, M. (2018). <em>Mobility justice</em>. Verso.',
                'Star, S. L. (1999). The ethnography of infrastructure. <em>American Behavioral Scientist, 43</em>(3), 377–391.',
                'Taylor, A. (Director). (2008). <em>Examined life</em> [Film]. Zeitgeist Films.',
                'U.S. Census Bureau. (2025). American Community Survey 5-year estimates, 2020–2024, via USAFacts.',
                'U.S. Department of Justice. (2022). Letter of findings: NYCTA’s Access-A-Ride program.',
                'Wallin, L. A., &amp; Jönson, H. (2026). Time, stress, and control in paratransit services. <em>Disability &amp; Society</em>.',
                'Williams, T. (1992). <em>Crackhouse: Notes from the end of the line</em>. Addison-Wesley.'
            ],
            links: [
                { text: 'Back to the start', href: '#title', alt: true }
            ],
            say: 'Map returns to the opening view of New York City.',
            location: { center: [-73.95, 40.73], zoom: 9.7, pitch: 0, bearing: 0 },
            onChapterEnter: [],
            onChapterExit: []
        }
    ]
};
