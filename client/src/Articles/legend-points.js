
const lp = text =>
    `<span style='color:#1290eb;font-weight:600;'>${text}</span>`;

const heading = (id, text) => `
    <h3 id='${id}'>${text}</h3>
    <hr class='title-hr'></hr>
`;

const table = (headers, rows) => `
    <div style='overflow-x:auto; margin:24px 0;'>
        <table style='width:100%; border-collapse:collapse; text-align:center;'>
            <thead>
                <tr style='border-bottom:2px solid #168fdb;'>
                    ${headers.map(header => `
                        <th style='padding:12px;'>${header}</th>
                    `).join('')}
                </tr>
            </thead>
            <tbody>
                ${rows.map(row => `
                    <tr style='border-bottom:1px solid #80808055;'>
                        ${row.map(cell => `
                            <td style='padding:10px;'>${cell}</td>
                        `).join('')}
                    </tr>
                `).join('')}
            </tbody>
        </table>
    </div>
`;

const formula = text => `
    <div style='margin:24px 0; padding:22px; border:1px solid #80808055; border-radius:8px; text-align:center;'>
        <b>${text}</b>
    </div>
`;

const legendPointsArticle = {
    id: 'legend-points',
    title: 'Ranking the Legends of the Pokémon TCG',
    author: 'Alex Wilson',
    authorSocial: '@alexwilsonTCG',
    authorSocialLink: 'https://twitter.com/alexwilsonTCG',
    authorImage: '/assets/authors/alexwilson.jpg',
    date: 'Jan 1, 2027',
    headerImage: '/assets/article-images/test.avif',
    imgMoveDown: false,

    sneakPeakText: "Who are the greatest Pokémon TCG players of all time? Introducing Legend Points, a new way to explore decades of Pokémon history.",

    description: "Explore the history of competitive Pokémon through Legend Points, a ranking system celebrating the greatest players and tournament accomplishments across generations.",

    datePublished: "2027-01-01",
    headerImageAlt: "Four Pokémon championship Pikachu trophies displayed together.",

    tableOfContents: [
        { id: 'introduction', text: 'Introducing Legend Points' },
        { id: 'historical-challenge', text: 'Comparing Generations' },
        { id: 'philosophy', text: 'What Makes a Legend?' },
        { id: 'eligible-events', text: 'Which Tournaments Count?' },
        { id: 'event-weighting', text: 'Tournament Prestige and Attendance' },
        { id: 'placement-weighting', text: 'Placement Multipliers' },
        { id: 'championship-bonuses', text: 'The Importance of Winning' },
        { id: 'scoring-tables', text: 'Tournament Scoring Tables' },
        { id: 'calculating-points', text: 'Calculating Legend Points' },
        { id: 'historical-eras', text: 'Modern, Legacy and Season Rankings' },
        { id: 'early-competitive-history', text: 'The Early Years of Competitive Pokémon' },
        { id: 'age-divisions', text: 'Ranking Across Age Divisions' },
        { id: 'ranking-methods', text: 'Career vs. Peak Performance' },
        { id: 'ranking-interpretation', text: 'Exploring Legends Player Rankings' },
        { id: 'historical-accuracy', text: 'The Challenges of Preserving History' },
        { id: 'transparency', text: 'The Future of Legend Points' },
        { id: 'conclusion', text: 'Closing Remarks' },
    ],

    content: `

<p>View the New Page: <a href='/players'>Legends Player Rankings</a></p>

<p id='introduction'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Who is the greatest Pokémon TCG player of all time? It's a question that comes up time and time again within our community, especially after someone wins another major championship or puts together an incredible season.</p>

<p>Some people will point to the number of World Championships a player has won. Others might look at Regional and International titles, consistency over multiple seasons, or how dominant a player was during their prime. And depending on when you started playing Pokémon, your answer might be completely different from someone else's.</p>

<p>One of my favorite things about working on PTCG Legends is discovering just how much competitive history this game has, the deeper and deeper I dig. There are players who dominated entire seasons, won championships across multiple age divisions, and accomplished incredible things long before many of today's players had even picked up their first Pokémon cards.</p>

<p>With so many years of tournament results now available on the site, I wanted to do something more with that history...</p>

<p>Introducing ${lp('Legend Points (LP)')}, a new way to explore and compare the accomplishments of competitive Pokémon TCG players throughout the history of the game.</p>

<p>The idea isn't to settle the debate over who the greatest player of all time is. Where's the fun in that? Instead, I wanted to give the community something that makes those conversations even more interesting.</p>


${heading('historical-challenge', 'Comparing Generations')}

<p>Competitive Pokémon looks very different today than it did twenty plus years ago. Regionals that once attracted a couple hundred players (which were considered HUGE) now regularly attract thousands. National Championships have been replaced by International Championships, prize structures have changed and increased, and there are far more opportunities to compete throughout a season for many around the world.</p>

<p>When people often argue over the greatest players of all time, many refer to players that won multiple Regional Championships, but in the legacy era. (Legacy era was named popularly by Limitless, defining events that happened in 2016 or earlier.) And while completely justified, how do we compare someone who won a Regional Championship in 2015 with someone who won one in 2026?</p>

<p>In all honesty, both accomplishments simply are not the same, thus giving both players the exact same number of points would ignore how much more difficult modern tournaments have become. But awarding points purely based on attendance would make some of the greatest players from the early years of Pokémon look relatively insignificant.</p>

<p>Neither feels right.</p>

<p>There's also the question of opportunity. A player competing today might attend more major tournaments in a single season than some older players attended throughout their entire careers.</p>

<p>These were some of the biggest challenges when putting together this new rankings system, and they're a big reason why the page offers several different ways to compare players rather than just one leaderboard.</p>


${heading('philosophy', 'What Makes a Legend?')}

<p>At its core, ${lp('Legend Points')} rewards what players have accomplished, not simply how often they've competed.</p>

<p>There are a few things I wanted to get right when building the system:</p>

<ul style='margin-left:25px;'>
    <li><b>History matters.</b> A championship won twenty years ago should still mean something today.</li><br>
    <li><b>Points never expire.</b> Players shouldn't lose recognition for retiring from the game.</li><br>
    <li><b>Prestige matters.</b> Winning Worlds isn't the same as winning a Regional, obviously.</li><br>
    <li><b>Attendance matters.</b> Larger tournaments should generally be worth more, but not to the point of making older tournaments irrelevant.</li><br>
    <li><b>Winning matters.</b> There's a difference between consistently making Top 8 and actually taking home the trophy.</li><br>
    <li><b>Every age division matters.</b> A player's competitive history doesn't begin the day they enter the Masters Division.</li><br>
    <li><b>Every point can be traced back to a result.</b> You can see exactly where a player's LP came from on their profile.</li>
</ul>
<br>
<p>Unlike a traditional player rating system, you don't lose Legend Points for having a bad tournament. They're a record of what you've achieved throughout your career. (There's no consistent way to prove that a player even attended a given event in the Legacy era.)</p>

<p>And one of the more important facts, a World Championship title won twenty years ago, is still a World Champion.</p>


${heading('eligible-events', 'Which Tournaments Count?')}

<p>The following tournaments currently contribute toward the Legends Player Rankings:</p>

<ul style='margin-left:25px;'>
    <li>World Championships</li>
    <li>International Championships</li>
    <li>National Championships</li>
    <li>Players Cups</li>
    <li>Regional Championships</li>
    <li>Special Championships / Events</li>
    <li>Worlds Open tournaments</li>
    <li>Tropical Mega Battle</li>
    <li>Super Trainer Showdowns</li>
    <li>Stadium Challenges</li>
</ul>
<br>
<p>Special Championships and Worlds Opens follow the same scoring structure as Regional Championships.</p>

<p>There are still several tournament categories I'd love to incorporate in the future, including Champions Leagues, Asia Championships, Premier Ball Leagues and so on. These tournaments have their own unique structures, so figuring out where they fit into the rankings will take a little more work.</p>

<p>Unofficial tournaments, modern retro-format tournaments and disqualified results do not award LP.</p>

{{worlds25image}}

<br>
${heading('event-weighting', 'Tournament Prestige and Attendance')}

<p>Every eligible tournament has a <b>base value</b>, which is used to calculate how many points each placement is worth.</p>

<p>For most tournaments, that value depends on two things: what kind of tournament it was and how many players competed in the relevant age division.</p>

<p>A modern Regional might have more players than an entire National Championship did ten years ago, but becoming the National Champion of your country was a huge accomplishment. That's why Nationals have a higher maximum value than Regionals.</p>

<p>The same goes for Worlds. It might have fewer players than some Regionals, but it's Worlds! Players spend an entire season trying to qualify for the opportunity to compete there.</p>

${table(
        ['Tournament', 'Base Value', 'Max Winner LP'],
        [
            ['World Championships', '100', '<b>200</b>'],
            ['International Championships', '55–70', '<b>100</b>'],
            ['National Championships', '25–60', '<b>80</b>'],
            ['Players Cups', '60', '<b>80</b>'],
            ['Regional Championships', '15–45', '<b>60</b>'],
            ['Special Championships', '15–45', '<b>60</b>'],
            ['Worlds Opens', '15–45', '<b>60</b>'],
            ['Super Trainer Showdowns', '10–40', '<b>50</b>'],
            ['Tropical Mega Battle', '30', '<b>50</b>'],
            ['Stadium Challenges', '5–30', '<b>40</b>']
        ]
    )}

<p>A tournament's base value is scaled against the maximum championship value for that tournament category. Once we know how much winning that tournament is worth, every other placement receives a percentage of that amount.</p>

<p>You'll notice and learn that attendance increases a tournament's value in steps rather than continuously. A Regional with 3,000 players isn't automatically worth twice as much as one with 1,500 players.</p>

<p>This keeps the growth of modern tournaments from completely overshadowing the accomplishments of older generations.</p>


${heading('placement-weighting', 'Placement Multipliers')}

<p>Once we know how much winning a tournament is worth, we can work out how many points every other placement receives. These percentages are the same across every tournament category.</p>

${table(
        ['Placement', 'Achievement', 'Champion LP Awarded'],
        [
            ['1st', 'Champion', '100%'],
            ['2nd', 'Finalist', '85%'],
            ['3rd–4th', 'Top 4', '70%'],
            ['5th–8th', 'Top 8', '55%'],
            ['9th–16th', 'Top 16', '45%'],
            ['17th–32nd', 'Top 32', '25%'],
            ['33rd–64th', 'Top 64', '12.5%'],
            ['65th–128th', 'Top 128', '5%'],
            ['129th–256th', 'Top 256', '2%'],
            ['257th–512th', 'Top 512', '0.5%'],
            ['513th or lower', 'Non-scoring', '0%']
        ]
    )}

<p>Making Top 8 at a tournament means you've earned the opportunity to compete for the championship itself. Whether that's out of a couple hundred players or several thousand, I wanted making top cut to be rewarded accordingly. Finishing just outside of top cut is still an incredible accomplishment, which is why Top 16 finishes retain a considerable amount of the tournament's value as well.</p>

<p>Anyone who's finished ninth at a Pokémon tournament knows how frustrating resistance can be. Sometimes the only thing separating eighth from ninth, or sixteenth from seventeenth, is an insignifigant tiebreaker such as an opponent's win percentage.</p>

<p>Given this unfortunate truth, I wanted those placement brackets to matter without making the difference between two players with similar records unnecessarily harsh.</p>

<p>Lower placements are still worth something, but the majority of points are concentrated toward the top of the standings.</p>

{{graphTheory}}


${heading('championship-bonuses', 'The Importance of Winning')}

<p>There are some incredible players who have made countless Top 8 appearances throughout their Pokémon career, but have never quite managed to win a major tournament. And then there are those who seem to find a way to close it out every time they make top cut, but may attend considerably fewer events.</p>

<p>I wanted championship victories to carry a little extra weight. Without that, a player attending enough tournaments and collecting lower placements could eventually overtake someone with multiple championship titles far too easily. And this <i>aint</i> no Play Point leaderboard...</p>

<h4>World Championships</h4>

<p>As the pinnacle of competitive Pokémon, the World Championships sit at the very top of the scoring system, with 200 LP awarded to its champion.</p>

${table(
        ['Placement', 'Multiplier', 'Legend Points'],
        [
            ['1st', '100%', '<b>200</b>'],
            ['2nd', '85%', '<b>170</b>'],
            ['3rd–4th', '70%', '<b>140</b>'],
            ['5th–8th', '55%', '<b>110</b>']
        ]
    )}

<p>Winning Worlds is worth twice as much as winning the largest International Championship. Even making Top 4 at Worlds is worth more than winning an Internationals. TPCi awards World's semi-finalists automatic invitations the next year for Pete's sake.</p>

<h4>Other Championships</h4>

<p>Across all eligible tournament categories, finishing second is worth 85% of what winning that same tournament would have awarded, while making Top 4 is worth 70% and making Top 8 is worth 55%.</p>

${table(
        ['Tournament', 'Champion', 'Finalist', 'Top 4', 'Top 8'],
        [
            ['World Championships', '<b>200.00</b>', '170.00', '140.00', '110.00'],
            ['International Championships', '<b>100.00</b>', '85.00', '70.00', '55.00'],
            ['National Championships', '<b>80.00</b>', '68.00', '56.00', '44.00'],
            ['Players Cups', '<b>80.00</b>', '68.00', '56.00', '44.00'],
            ['Regional Championships*', '<b>60.00</b>', '51.00', '42.00', '33.00'],
            ['Tropical Mega Battle', '<b>50.00</b>', '42.50', '35.00', '27.50'],
            ['Super Trainer Showdowns', '<b>50.00</b>', '42.50', '35.00', '27.50'],
            ['Stadium Challenges', '<b>40.00</b>', '34.00', '28.00', '22.00']
        ]
    )}

<p style='font-size:0.85em;'><i>*Includes Special Championships and Worlds Opens.</i></p>

<p>This keeps the value of each placement consistent across tournaments, regardless of their prestige or attendance.</p>

${heading('scoring-tables', 'Tournament Scoring Tables')}

<p>Curious how this all adds up? Flip through the different tournament types below to explore their maximum LP values.</p>

{{legendPointsBreakdown}}

<p>For tournaments that scale with attendance, here's how their base values and scoring cutoffs are determined.</p>

<h4>International Championships</h4>

${table(
        ['Attendance', 'Base LP', '1st Place', '2nd Place', 'Standard Cutoff'],
         [
            ['Under 400 / Unknown', '55', '78.57', '66.79', 'Top 64'],
            ['400–799', '60', '85.71', '72.86', 'Top 64'],
            ['800–1,599', '65', '92.86', '78.93', 'Top 128'],
            ['1,600–2,047', '70', '100.00', '85.00', 'Top 256'],
            ['2,048+', '70', '100.00', '85.00', 'Top 512']
        ]
    )}

<h4>National Championships</h4>

${table(
        ['Attendance', 'Base LP', '1st Place', 'Standard Cutoff'],
        [
            ['Under 64 / Unknown', '25', '33.33', 'Top 8'],
            ['64–127', '30', '40.00', 'Top 16'],
            ['128–255', '40', '53.33', 'Top 32'],
            ['256–511', '50', '66.67', 'Top 64'],
            ['512+', '60', '80.00', 'Top 128']
        ]
    )}

<h4>Players Cups</h4>
<br>
<p>When COVID brought in-person competitive Pokémon to a halt, the Players Cups gave everyone around the world something to compete for again.</p>

<p>What made these tournaments particularly special was that players could compete from their homes without having to spend hundreds or even thousands of dollars traveling to an event. It gave many players an opportunity to compete on the international stage that they might not have otherwise ever had.</p>

<p>With only four main Players Cups ever held, I felt that winning one deserved more recognition than winning a Regional, placing them alongside National Championships at ${lp('80 LP')} for a victory.</p>

${table(
        ['Placement', 'Legend Points'],
       [
            ['1st', '<b>80.00</b>'],
            ['2nd', '68.00'],
            ['3rd–4th', '56.00'],
            ['5th–8th', '44.00'],
            ['9th–16th', '36.00']
        ]
    )}

<p>All four Players Cups are worth the same amount of LP, with points awarded to the Top 16 of the global finals. The Players Cup Invitational events are not included.</p>

<h4>Regional Championships, SPEs and Worlds Opens</h4>

${table(
        ['Attendance', 'Base LP', '1st Place', 'Standard Cutoff'],
        [
            ['Under 64 / Unknown', '15', '20.00', 'Top 8'],
            ['64–127', '20', '26.67', 'Top 16'],
            ['128–255', '25', '33.33', 'Top 32'],
            ['256–511', '30', '40.00', 'Top 64'],
            ['512–1,023', '35', '46.67', 'Top 128'],
            ['1,024–1,599', '40', '53.33', 'Top 256'],
            ['1,600+', '45', '60.00', 'Top 512']
        ]
    )}
    <h4>Super Trainer Showdowns</h4>

${table(
        ['Attendance', 'Base LP', '1st Place', 'Standard Cutoff'],
        [
            ['Under 64 / Unknown', '10', '12.50', 'Top 8'],
            ['64-127', '15', '18.75', 'Top 16'],
            ['128–255', '20', '25.00', 'Top 32'],
            ['256–511', '25', '31.25', 'Top 64'],
            ['512–1,023', '30', '37.50', 'Top 64'],
            ['1,024–1,599', '35', '43.75', 'Top 64'],
            ['1,600+', '40', '50.00', 'Top 64']
        ]
    )}
<h4>Stadium Challenges</h4>

${table(
        ['Attendance', 'Base LP', '1st Place', 'Standard Cutoff'],
        [
            ['Under 64 / Unknown', '5', '6.67', 'Top 8'],
            ['64–127', '10', '13.33', 'Top 16'],
            ['128–255', '15', '20.00', 'Top 32'],
            ['256–511', '20', '26.67', 'Top 64'],
            ['512–1,023', '25', '33.33', 'Top 64'],
            ['1,024+', '30', '40.00', 'Top 64']
        ]
    )}

<h4>What If We Don't Know the Attendance?</h4>

<p>This is where things get a little tricky, especially when dealing with older tournaments.</p>

<p>Imagine we have the complete Top 32 standings from a Regional Championship in 2016, but no record of how many players attended. It wouldn't make much sense to assume it was a tiny tournament and only award points to its Top 8. With Top 32 data, we can assume that means those 32 players made up the Day 2 threshold, meaning the event had at least 227 players in attendance.</p>

<p>When Day 1 attendance is unknown, the system looks at how many placements we have documented and how many players made Day 2, using whichever number is higher. This helps establish a minimum base value and scoring cutoff without having to guess how many players originally attended.</p>

<p>Here's what those numbers can tell us about the minimum value of a championship victory:</p>

${table(
        ['Known Placements / Day 2', 'Regional', 'National', 'STS', 'Stadium', 'International'],
        [
            ['8', '20.00', '33.33', '12.50', '6.67', '78.57'],
            ['16', '26.67', '40.00', '18.75', '13.33', '78.57'],
            ['32', '26.67', '53.33', '18.75', '13.33', '78.57'],
            ['64', '40.00', '66.67', '31.25', '26.67', '78.57'],
            ['128', '46.67', '80.00', '31.25', '26.67', '92.86'],
            ['256', '53.33', '80.00', '31.25', '26.67', '100.00'],
            ['512', '60.00', '80.00', '31.25', '26.67', '100.00']
        ]
    )}

<p>For example, if we have sixteen documented placements from an old National Championship, its winner receives at least 40 LP and players finishing 9th through 16th receive at least 18 LP.</p>

<p>We don't need to guess how many people originally attended. We can work with the information we actually have.</p>

<h4>Scoring Cutoffs</h4>

<p>A scoring cutoff simply determines how far down the standings points are awarded. If a Regional has a Top 64 cutoff, finishing 65th or lower won't earn any LP.</p>

<p>Points are never awarded beyond the supported size of a tournament's field, and some historical tournaments have additional limits, which we'll get into shortly.</p>


${heading('calculating-points', 'Calculating Legend Points')}

<p>Despite all the tables above, calculating LP for an individual result is actually pretty simple.</p>

${formula(
        `Champion LP = (Base Event Value ÷ Maximum Base Value) × Maximum Champion LP`
    )}

${formula(
        `Legend Points = Champion LP × Placement Multiplier × Historical Weight`
    )}

<p>The historical weight is normally 1.00. The only event currently receiving a different weight is the 2002 World Championships, at 0.50.</p>

<p>Let's say you finish 12th at a Regional with 1,690 Masters. Winning that tournament is worth 60 LP, and a Top 16 finish is worth 45% of that amount.</p>

<p><b>60 × 0.45 = 27.00 LP</b></p>

<p>Or perhaps you finish 121st at an International Championship with 3,752 Masters. Winning that tournament is worth 100 LP, and a Top 128 finish is worth 5%.</p>

<p><b>100 × 0.05 = 5.00 LP</b></p>

<h4>Comparing Two Regional Victories</h4>

<p>Here's a real example of how the attendance system helps balance championships from different generations.</p>

<p>The <a href='/tournaments/2017_COLLINSVILLE'>2017 Collinsville Regional Championships</a> had 705 Masters, giving it an attendance-based value of 35.</p>

<p>To calculate the value of winning a Regional, we multiply its base value by 60 divided by 45.</p>

<p>So the LP value of whomever won that event is: <b>35 × (60 ÷ 45) = 46.67 LP</b></p>

<p>Now compare that with the <a href='/tournaments/2027_LAS-VEGAS'>2027 Las Vegas Regional Championships</a>, which had 2,876 Masters and a base value of 45.</p>

<p><b>45 × (60 ÷ 45) = 60.00 LP</b></p>

<p>Las Vegas had more than four times as many players, but its championship is worth only about 29% more under those attendance tiers.</p>

<p>This is exactly the kind of balance I was hoping to achieve. Winning a massive modern Regional deserves additional recognition, but winning a Regional in 2017 was still an incredible accomplishment, as was a 200 player Regional in 2012.</p>

<p>For anyone interested in the math behind the rankings, individual tournament scores are rounded to two decimal places before being added together. The system stores them as whole hundredths to avoid rounding discrepancies when calculating career totals.</p>


${heading('historical-eras', 'Modern, Legacy and Season Rankings')}

<p>Not everyone is interested in comparing players across the entire history of the game. And in many ways, it's not even fair to only rely on that. It's just as important to see who dominated a particular generation or season.</p>

<p>The Legends Player Rankings offer three main historical filters:</p>

<ul style='margin-left:25px;'>
    <li><b>All-Time:</b> Every eligible tournament in the archive.</li><br>
    <li><b>Modern:</b> The 2017 competitive season onward.</li><br>
    <li><b>Legacy:</b> The 2016 competitive season and earlier.</li>
</ul>
<br>
<p>As popularized by Limitless, the Modern and Legacy split follows the major changes to organized play around the 2017 season, including the introduction of International Championships and the restructuring of events.</p>

<p>Tournaments are grouped by competitive season, not calendar year. A Regional held in late 2016 as part of the 2017 season belongs to the Modern era.</p>

<h4>Historical Scoring Depth</h4>

<p>Older tournaments generally had much smaller fields and different tournament structures. Because of this, Legacy tournaments have lower maximum scoring cutoffs.</p>

${table(
        ['Tournament', 'Legacy', 'Modern'],
        [
            ['World Championships', 'Top 128', 'Top 256'],
            ['International Championships', '—', 'Top 512'],
            ['National Championships', 'Top 128', '—'],
            ['Regional Championships', 'Top 64', 'Top 512'],
            ['Special Championships', 'Top 32', 'Top 512']
        ]
    )}

<p>These limits only affect how far down the standings points can be awarded. Winning an older tournament doesn't automatically earn fewer points just because it belongs to the Legacy era.</p>

<h4>Individual Seasons</h4>

<p>You can also explore individual competitive seasons from 1999 onward. Want to see who had the best season in 2008? Or revisit the biggest names from your first year of competitive Pokémon? Now you can.</p>

${heading('early-competitive-history', 'The Early Years of Competitive Pokémon')}

<p>One of the parts of this update I'm particularly excited about is bringing some of the earliest competitive Pokémon tournaments into the rankings.</p>

<p>Before the Regional, National and World Championship circuit most of us grew up with, Wizards of the Coast was organizing some pretty incredible Pokémon events of its own.</p>

<p>These tournaments don't always get the recognition they deserve, partly because so much of their history has been lost time, with the never-ending blip that's causing old websites, magazine articles and tournament reports vanish each passing day.</p>

<h4>Tropical Mega Battle</h4>
<br>

<p>Long before thousands of players began traveling around the world to compete at International Championships, young Pokémon players from different countries were coming together in Hawaii to compete at the Tropical Mega Battle.</p>

<p>These events, held between 1999 and 2002, were some of the earliest international Pokémon TCG competitions. (Many players considered them the earliest iteration of Worlds.)</p>

<p>They were a very different experience from the World Championships we know today, with small invitational fields and some unusual tournament formats. I wanted to recognize their importance without treating them as direct equivalents to modern Worlds.</p>

<p>As a result, Tropical Mega Battle placements are worth 25% of their corresponding World Championship values.</p>

${table(
        ['Placement', 'Legend Points'],
         [
            ['1st', '<b>50.00</b>'],
            ['2nd', '42.50'],
            ['3rd–4th', '35.00'],
            ['5th–8th', '27.50']
        ]
    )}

<h4>Super Trainer Showdowns</h4>
<br>

<p>The Super Trainer Showdowns were some of the biggest Pokémon competitions of the Wizards era. At a time when the game was still finding its feet competitively, these events brought together huge numbers of Pokémon fans and players.</p>

<p>Looking back at the surviving tournament reports, it's fascinating to see how competitive the game already was in those early years.</p>

<p>After all my years of digging deep into the history of these tournaments, Super Trainer Showdowns sit below Regional Championships. Winning one was still a great accomplishment in the early years of competitive Pokémon, with victories worth up to ${lp('50 LP')} max, depending on attendance.</p>

<h4>Stadium Challenges</h4>
<br>

<p>Stadium Challenges were another important part of early organized play, spanning the transition from Wizards of the Coast to Pokémon's own tournament circuit.</p>

<p>They have their own attendance-based scoring structure, sitting below Super Trainer Showdowns, with a maximum championship value of ${lp('40 LP')}.</p>

<h4>2002 World Championships</h4>
<br>

<p>While many Pokémon players associate the beginning of Worlds with 2004 (the first TPCi officially hosted), Wizards of the Coast actually held a World Championship in 2002.</p>

<p>Its structure was quite different from the Worlds we know today. There were restrictions on the ages of its competitors, and players aged 15 and older didn't have a conventional Masters Division to compete in. Instead, older players competed in the "Professor Challenge", though nearly everyone at that time considered those adult players equally competing for a Worlds title.</p>

<p>For the purposes of the Legends Player Rankings, the 2002 World Championships are worth half of the usual World Championship values, and the Professor Challenge is counted toward the Masters Division.</p>

${table(
        ['Placement', '2002 Worlds LP'],
        [
            ['1st', '<b>100.00</b>'],
            ['2nd', '85.00'],
            ['3rd–4th', '70.00'],
            ['5th–8th', '55.00'],
            ['9th–16th', '45.00'],
            ['17th–32nd', '25.00'],
            ['33rd–64th', '12.50'],
            ['65th–128th', '5.00']
        ]
    )}

<p>This is the only Professor tournament that contributes toward the Legends Player Rankings. (Funny how Wizards' aweful PR of old still causes problems today.)</p>

<p>There's still a lot of work to be done uncovering results from these early events, but it's exciting to finally have a place for them alongside the rest of competitive Pokémon history.</p>

{{seniorsPlaying}}

<br>
${heading('age-divisions', 'Ranking Across Age Divisions')}

<p>Something I've always loved about competitive Pokémon is that players can grow up playing the game. Some of the biggest names in the Masters Division today were winning championships as Seniors and Juniors years prior.</p>

<p>Why should those accomplishments disappear when they age up?</p>

<p>Legend Points are awarded across all three age divisions:</p>

<ul style='margin-left:25px;'>
    <li>Masters Division</li>
    <li>Senior Division</li>
    <li>Junior Division</li>
</ul>
<br>
<p>Historical "Older Senior" and "Younger Senior" divisions are grouped together under standard Seniors.</p>

<p>A Junior World Champion earns the same LP as a Masters World Champion. Both players won the biggest tournament available to them in their respective divisions.</p>

<p>For attendance-based tournaments, however, each division is calculated separately. As a result, Seniors and Juniors generally earn fewer LP due to their smaller attendance figures.</p>

<p>For example, here's how a Regional with 1,690 Masters, 250 Seniors and 90 Juniors would be valued based on attendance alone.</p>

${table(
        ['Division', 'Attendance', 'Base LP', 'Champion LP'],
        [
            ['Masters', '1,690', '45', '60.00'],
            ['Seniors', '250', '25', '33.33'],
            ['Juniors', '90', '20', '26.67']
        ]
    )}

<p>The difference in points comes from the size of the tournament, not the age of the player.</p>

<p>By default, the <a href='/players'>Legends Player Rankings homepage</a> displays the Masters Division. You can switch to Juniors, Seniors or All Divisions to explore the accomplishments of players throughout their entire competitive journey.</p>

<p>It's especially fun looking through the Junior and Senior leaderboards and recognizing names that would eventually become some of the biggest Masters division players in history.</p>


${heading('ranking-methods', 'Career vs. Peak Performance')}

<p>Is a player who won three World Championships over a short career greater than someone who spent fifteen years consistently winning Regionals and Internationals?</p>

<p>There isn't necessarily a right answer, which is why the Legends Player Rankings offer four different ranking methods give a broader scope of ranking players throughout history.</p>

<h4>Career Rankings</h4>
<br>

<p>This is the default ranking, it adds together every result a player has achieved within the selected era, season and division.</p>

${formula('Career LP = Sum of all eligible tournament scores')}

<p>This is where players with long, successful careers really shine. Every result counts, and there's no limit to how many tournaments can contribute to their total.</p>

<h4>Peak Performance - Best 3</h4>
<br>

<p>Only a player's three highest-scoring results count.</p>

<p>This is all about the biggest moments of someone's career. A three-time World Champion (could you imagine) would have 600 LP, the highest possible ranking within the category, regardless of how many other tournaments they've attended.</p>

<p>This is where the Legends Player Rankings really shine. Who is the greatest player of all time, and what defines greatness? Is it a player's entire competitive career or the strength of their three greatest accomplishments? With multiple ranking methods and filters to explore, you can approach that question from several different perspectives.</p>

<h4>Peak Performance - Best 10</h4>
<br>

<p>A player's ten highest-scoring results. This offers a nice balance between having a few incredible accomplishments and being able to produce those kinds of results consistently.</p>

<h4>Peak Performance - Best 20</h4>
<br>

<p>A player's twenty highest-scoring results. This gives established veterans more room to showcase their accomplishments without counting every lower placement they've accumulated over the years.</p>

<h4>How Much of a Difference Does It Make?</h4>
<br>

<p>Imagine two players:</p>

<ul style='margin-left:25px;'>
    <li><b>Player A:</b> Three World Championship victories.</li><br>
    <li><b>Player B:</b> Two International victories, six Regional victories and twenty additional Regional Top 32 finishes, all at maximum-value tournaments.</li>
</ul>

${table(
        ['Ranking Method', 'Player A', 'Player B'],
        [
            ['Career', '600.00', '<b>860.00</b>'],
            ['Best 3', '<b>600.00</b>', '260.00'],
            ['Best 10', '<b>600.00</b>', '590.00'],
            ['Best 20', '600.00', '<b>740.00</b>']
        ]
    )}

<p>Player B has the more extensive career, but Player A has the more impressive collection of their three biggest accomplishments.</p>

<p>Both players have had incredible careers, and I think it's interesting to see how differently they rank depending on what we're looking at.</p>

<p>Peak rankings use a player's highest-valued results, not their most recent ones. If a player has fewer than three, ten or twenty results, we simply count the ones they have.</p>


${heading('ranking-interpretation', 'Exploring the Legends Player Rankings')}

<p>Between the different eras, individual seasons, age divisions and ranking methods, there are countless ways to explore the Legends Player Rankings.</p>

<p>You might find that a player ranked outside the All-Time Top 100 was actually one of the most dominant players of a particular season. Or that someone with a relatively short career ranks incredibly highly when looking at Best 3.</p>

<p>A few things to know while exploring the page:</p>

<ul style='margin-left:25px;'>
    <li>Only results within your selected era, season and division count.</li><br>
    <li>Players with identical LP totals share the same rank. If two players are tied for second, the next player is fourth.</li><br>
    <li>Players without any scoring results won't appear on that particular leaderboard.</li><br>
    <li>A player's rank can change even if their own LP total hasn't, as other players earn points or older results are discovered.</li>
</ul>
<br>
<p>I'd encourage everyone to play around with the different filters. Some of the most interesting things I've found while building this feature came from looking beyond the default All-Time leaderboard.</p>

{{worlds04}}

<br>
${heading('historical-accuracy', 'The Challenges of Preserving History')}

<p>If you've spent any time exploring the older tournaments on PTCG Legends, you've probably noticed that some have complete standings and decklists, while others only have a handful of names.</p>

<p>Unfortunately, a lot of competitive Pokémon history was never properly archived. Websites have disappeared, tournament reports have been lost, and some results exist only in old forum posts or photographs.</p>

<h4>Missing Tournament Information</h4>
<br>

<p>There are players who won championships twenty years ago whose names we still don't know. Others have multiple Regional victories that haven't been added to the archive yet.</p>

<p>Finding those results is one of the most rewarding parts of working on PTCG Legends. Every time we recover an old tournament report or someone sends in a photograph of historical standings, another piece of Pokémon history comes back to life.</p>

<p>As we discover more results and attendance figures, the rankings will change. You can follow those discoveries on our <a href='/archive-updates'>Archive Updates</a> page. (Making that page more important than ever!) </p>

<h4>Identifying Players</h4>
<br>

<p>Another surprisingly difficult part of maintaining a historical tournament database is figuring out whether two differently spelled names belong to the same person.</p>

<p>This is especially challenging with Senior and Junior results, where surnames are often abbreviated. Players may also appear under different nationalities, spellings or names throughout their careers...</p>

<p>Whenever we can confidently identify these players, their results are combined into a single profile without counting the same tournament result twice.</p>

<p>If you notice missing results, duplicate profiles, incorrect names or anything else that could help improve the archive, please join our <a href='https://discord.com/invite/P8vKM8REr4' target='_blank' rel='noopener noreferrer'>Discord</a> or <a href='mailto:ptcglegends@gmail.com'>send us an email</a>!</p>

<p>Even the smallest bit of information can be incredibly helpful.</p>

<br>
${heading('transparency', 'The Future of Legend Points')}

<p>One thing that was really important to me when building this feature was making sure you could see exactly where a player's points came from.</p>

<p>Visit any player profile and you'll find their Legend Points alongside their tournament results. You can sort their accomplishments by LP, switch between divisions and eras, and see which tournaments contributed the most to their career.</p>

<p>You'll also notice that some results are worth 0 LP. That doesn't mean those results weren't impressive! They might simply fall outside the scoring cutoff or belong to a tournament category that hasn't been incorporated yet.</p>

<p>I expect the Legends Player Rankings to continue evolving alongside PTCG Legends. There are more historical tournaments to uncover, more categories to explore and probably a few things we'll learn along the way.</p>

<p>I'm genuinely interested in hearing what the community thinks of the system and how we might improve it.</p>

<p style='font-size:0.85em;'><i>Legend Points are exclusive to PTCG Legends and are separate from official Play! Pokémon Championship Points.</i></p>

{{walkinInNats}}

<br>
${heading('conclusion', 'Closing Remarks')}

<p>Competitive Pokémon has been around for a long time, and there's so much more to its history than the tournaments we watch on the weekends.</p>

<p>There are generations of players who helped shape this game, developed incredible decks, won championships and created memories that many of us still talk about years later.</p>

<p>I hope the Legends Player Rankings inspire people not only to explore the history of our game, but to become a part of it. Maybe you'll discover a great player you've never heard of, revisit the results of a tournament you attended years ago, or find yourself comparing your favorite players from entirely different generations. Who knows, maybe one day you'll find yourself lifting the World Championship trophy and becoming a Legend yourself.</p>

<p>And as for who the greatest Pokémon TCG player of all time is? I'll leave that debate to the community. (And hopefully using PTCG Legends to prove your friends wrong.)</p>

<p>Preserving the history of competitive Pokémon has always been at the heart of PTCG Legends, and I'm excited to see where we can take it next.</p>

<p><b>Thank you to everyone who has supported the site, contributed to the archive and helped keep the history of this incredible game alive!</b></p>

<p>View the New Page: <a href='/players'>Legends Player Rankings</a></p>

`
};

export default legendPointsArticle;
