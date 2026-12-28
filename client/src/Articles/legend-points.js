
const legendPointsArticle = {
    id: 'legend-points',
    title: 'Ranking the History of the Pokémon TCG',
    author: 'PTCG Legends',
    authorImage: '/assets/authors/ptcg-legends.png',
    date: 'Dec 27, 2026',
    headerImage: '/assets/article-images/test.avif',
    imgMoveDown: false,
    sneakPeakText: "Introducing Legend Points (LP), a comprehensive historical ranking system designed to evaluate accomplishments across generations.",
    description: "Introducing Legend Points, a historical ranking system evaluating the greatest competitive Pokémon TCG players across generations, championships, and age divisions.",
    datePublished: "2026-12-27",
    headerImageAlt: "Four Pokémon championship Pikachu trophies displayed together.",
    tableOfContents: [
        { id: 'introduction', text: 'Introduction' },
        { id: 'historical-challenge', text: 'The Challenge of Historical Rankings' },
        { id: 'philosophy', text: 'The Philosophy Behind Legend Points' },
        { id: 'eligible-events', text: 'Eligible Tournament Categories' },
        { id: 'event-weighting', text: 'Tournament Prestige and Attendance' },
        { id: 'placement-weighting', text: 'Placement Multipliers' },
        { id: 'championship-bonuses', text: 'Championship Achievement Bonuses' },
        { id: 'scoring-tables', text: 'Tournament Scoring Tables' },
        { id: 'calculating-points', text: 'Calculating Legend Points' },
        { id: 'historical-eras', text: 'Modern and Legacy Eras' },
        { id: 'age-divisions', text: 'Ranking Across Age Divisions' },
        { id: 'ranking-methods', text: 'Career and Peak Performance Rankings' },
        { id: 'ranking-interpretation', text: 'Interpreting the Legends Rankings' },
        { id: 'historical-accuracy', text: 'Historical Accuracy and Limitations' },
        { id: 'transparency', text: 'Transparency and Continued Development' },
        { id: 'conclusion', text: 'Closing Remarks' },
    ],
    content: `

<p>View the New Page: <a href='/players'>Legends Rankings</a></p>

<p id='introduction'>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Few subjects within the competitive Pokémon TCG community inspire as much enduring debate as the question of who the greatest players of all time are. Such discussions frequently emerge following major championship victories, extraordinary tournament performances, or the continued success of established competitive veterans. Yet, despite the passion with which these debates are conducted, the community has historically lacked a comprehensive and standardized framework through which the accomplishments of players from different generations can be meaningfully compared. From the earliest organized competitions at the turn of the millennium to the internationally attended championships of the modern era, generations of competitors have distinguished themselves through exceptional performances, remarkable consistency, and championship victories. Establishing a fair, historically inclusive, and mathematically consistent means of evaluating these accomplishments is the fundamental ambition behind this article, and update on PTCG Legends - introducing <span style='color:#1290eb;font-weight:600;'>Legend Points (LP)</span>.</p>

<p>How should a Regional Championship victory from 2015 be evaluated alongside a Regional Championship victory from 2027? How should a three-time World Champion be compared with a competitor who has accumulated dozens of prestigious tournament finishes throughout an extensive career? Furthermore, how should the accomplishments of Junior and Senior Division competitors be recognized alongside those achieved in the Masters Division?</p>

<p>These questions form the foundation of <span style='color:#1290eb;font-weight:600;'>Legend Points</span>, an independent historical ranking methodology developed by PTCG Legends to quantify, contextualize, and preserve competitive accomplishments throughout the documented history of the Pokémon Trading Card Game.</p>

<p>Rather than evaluating players exclusively through contemporary tournament results, <span style='color:#1290eb;font-weight:600;'>Legend Points</span> seek to establish a common framework through which accomplishments from substantially different competitive environments can be recognized and remain consistent. The objective is not to declare, with mathematical certainty, who the greatest Pokémon player of all time is. Such a determination necessarily involves considerations that extend beyond tournament standings. Instead, the Legends Rankings provide a transparent and reproducible measurement of documented competitive achievement.</p>

<p>This article serves as the methodological reference for the Legends Rankings, detailing the principles, mathematical calculations, eligibility requirements, and historical considerations upon which the system is constructed.</p>


<h3 id='historical-challenge'>The Challenge of Historical Rankings</h3>
<hr class='title-hr'></hr>

<p>The competitive structure of the Pokémon Trading Card Game has undergone considerable transformation throughout its existence. Tournament attendance, geographical accessibility, qualification requirements, age divisions, tournament formats, and the frequency of major competitions have all evolved.</p>

<p>In earlier competitive seasons, Regional Championships frequently consisted of substantially smaller fields than the Regionals of today. National Championships represented the culmination of domestic competition, while the World Championships brought together qualified competitors from participating countries. Modern organized play, by comparison, features Regional Championships capable of attracting thousands of participants (far more than any Nationals of the legacy era), alongside International Championships that draw competitors from across the globe each and every time.</p>

<p>Consequently, a ranking methodology that treats every tournament victory as an identical accomplishment would overlook meaningful differences in tournament scale and prestige. Conversely, a methodology that evaluates accomplishments exclusively according to attendance would risk diminishing the significance of historical championships simply because the competitive community was smaller during those periods.</p>

<p>Neither approach adequately represents the history of the game.</p>

<p>There is also a fundamental disparity in competitive opportunity. A contemporary competitor may attend numerous major championships within a single season, whereas competitors from earlier generations often had considerably fewer opportunities to accumulate results. International travel, financial resources, geographical location, and the distribution of organized play events further influence the opportunities available to individual competitors.</p>

<p>These differences cannot be eliminated entirely through mathematics. They can, however, be acknowledged and addressed through a methodology that recognizes multiple dimensions of competitive achievement rather than relying upon a single statistic.</p>


<h3 id='philosophy'>The Philosophy Behind Legend Points</h3>
<hr class='title-hr'></hr>

<p>The <span style='color:#1290eb;font-weight:600;'>Legend Points</span> methodology is founded upon the distinction between competitive participation and competitive achievement. Merely attending a tournament does not constitute a scoring accomplishment. Points are awarded for achieving sufficiently distinguished placements within eligible competitions, with the value of each accomplishment determined by the characteristics of the tournament itself.</p>

<p>Several fundamental principles guide the system:</p>

<ul style='margin-left:25px;'>
    <li><b>Historical inclusivity:</b> Competitive accomplishments should remain relevant regardless of the generation in which they were achieved.</li><br>
    <li><b>Permanent recognition:</b> Historical accomplishments should not lose their value merely because time has passed.</li><br>
    <li><b>Tournament prestige:</b> Events occupying different positions within organized play should carry appropriately differentiated values.</li><br>
    <li><b>Competitive scale:</b> Tournament attendance should influence the value of an accomplishment without becoming its sole determining factor.</li><br>
    <li><b>Placement significance:</b> Exceptional tournament finishes should receive substantially greater recognition than lower placements.</li><br>
    <li><b>Championship distinction:</b> Winning a tournament represents an accomplishment deserving additional recognition beyond ordinary placement weighting.</li><br>
    <li><b>Division inclusivity:</b> Accomplishments achieved in not only the Masters Divisions, but also the Senior and Junior divisions should be preserved and recognized.</li><br>
    <li><b>Transparency:</b> Every awarded point should be attributable to an identifiable tournament result and an established scoring methodology.</li><br>
</ul>

<p>These principles collectively establish <span style='color:#1290eb;font-weight:600;'>Legend Points</span> as a measurement of historical accomplishment rather than a prediction of present-day competitive ability.</p>

<p>Unlike a rating system that increases or decreases according to individual match outcomes, <span style='color:#1290eb;font-weight:600;'>Legend Points</span> accumulate through documented tournament performances. A player does not lose points for experiencing an unsuccessful tournament, taking an extended absence from competition, or retiring from the game.</p>

<p>A World Championship won twenty years ago remains a World Championship. The passage of time does not diminish the accomplishment itself.</p>


<h3 id='eligible-events'>Eligible Tournament Categories</h3>
<hr class='title-hr'></hr>

<p>Not every competition documented within the PTCG Legends archive contributes toward the Legends Rankings. The historical database encompasses a broader collection of tournaments than those presently incorporated into the scoring methodology.</p>

<p>The following tournament categories constitute the principal foundation of <span style='color:#1290eb;font-weight:600;'>Legend Points</span>:</p>

<ul style='margin-left:25px;'>
    <li>World Championships</li>
    <li>International Championships</li>
    <li>National Championships</li>
    <li>Regional Championships</li>
    <li>Special Championships / Events</li>
    <li>Worlds Open tournaments</li>
    <li>Players Cup events</li>
    <li>Super Trainer Showdowns</li>
    <li>Stadium Challenges</li>
</ul>
<br>
<p>World's Open tournaments are evaluated according to the Regional Championship scoring structure. Although these competitions take place in association with the World Championships, their competitive function is more appropriately represented by the Regional Championship category, as they were considered by TPCi in their time.</p>

<p>Historical National Championships are incorporated alongside other National Championships, ensuring that accomplishments from periods preceding the introduction of the modern International Championship structure remain represented.</p>

<p>Several historically significant tournament categories, including the Tropical Mega Battle, Champions League tournaments, Asia Championships, Premier Ball League competitions, and certain Invitational events, are not presently incorporated into the standard scoring methodology. Though they may be in the future.</p>

<p>The exclusion of these competitions should not be interpreted as a judgment concerning their historical importance. Rather, their qualification structures, competitive environments, and relationships to the broader organized play system require additional consideration before an appropriate scoring framework can be established.</p>

<p>Unofficial, non-sanctioned tournaments and contemporary retro-format competitions are also excluded.</p>

<p>Disqualified results are likewise excluded from LP calculations.</p>

{{worlds25image}}

<h3 id='event-weighting'>Tournament Prestige and Attendance</h3>
<hr class='title-hr'></hr>

<p>Every eligible tournament is assigned a <b>base event value</b>. This value represents the foundation from which individual placement scores are calculated.</p>

<p>With the exception of the World Championships, the base event value is determined by two characteristics: the tournament category and the number of participants within the relevant age division.</p>

<p>Tournament category establishes the relative prestige of the competition, while attendance provides an additional measurement of competitive scale. These two characteristics are deliberately considered together.</p>

<p>A large Regional Championship may require a competitor to navigate a substantially larger field than a smaller National Championship. Nevertheless, a National Championship historically occupied a different position within organized play, representing a country's national title. Attendance alone cannot fully express that distinction.</p>

<p>Similarly, a World Championship may contain fewer competitors than a modern Regional Championship. However, its qualification requirements, international representation, and position as the culmination of the competitive season distinguish it from ordinary open-entry competition.</p>

<p>For this reason, the World Championships retain a fixed base event value of 100 LP, independent of attendance.</p>

<div style='overflow-x:auto; margin:24px 0;'>
    <table style='width:100%; border-collapse:collapse; text-align:center;'>
        <thead>
            <tr style='border-bottom:2px solid #168fdb;'>
                <th style='padding:12px; text-align:left;'>Tournament Category</th>
                <th style='padding:12px;'>Base Value Range</th>
                <th style='padding:12px;'>Max Winner LP</th>
            </tr>
        </thead>
        <tbody>
            <tr style='border-bottom:1px solid #80808055;'>
                <td style='padding:12px; text-align:left;'>World Championships</td>
                <td>100</td>
                <td><b>200</b></td>
            </tr>
            <tr style='border-bottom:1px solid #80808055;'>
                <td style='padding:12px; text-align:left;'>International Championships</td>
                <td>55–70</td>
                <td><b>100</b></td>
            </tr>
            <tr style='border-bottom:1px solid #80808055;'>
                <td style='padding:12px; text-align:left;'>National Championships</td>
                <td>25–60</td>
                <td><b>80</b></td>
            </tr>
            <tr style='border-bottom:1px solid #80808055;'>
                <td style='padding:12px; text-align:left;'>Regional Championships</td>
                <td>15–45</td>
                <td><b>60</b></td>
            </tr>
            <tr style='border-bottom:1px solid #80808055;'>
                <td style='padding:12px; text-align:left;'>World Championships Opens</td>
                <td>15–45</td>
                <td><b>60</b></td>
            </tr>
            <tr>
                <td style='padding:12px; text-align:left;'>Special Championships</td>
                <td>10–30</td>
                <td><b>40</b></td>
            </tr>
        </tbody>
    </table>
</div>

<p>National Championships receive particularly substantial weighting in recognition of their historical position. Before the introduction of International Championships, Nationals frequently represented one of the most prestigious competitive opportunities available outside of the World Championships.</p>

<p>Nevertheless, because National Championships were conducted across numerous individual countries, their maximum value remains below that of International Championships.</p>

<p>Attendance is evaluated through discrete thresholds rather than a continuously increasing mathematical function. This prevents exceptionally large modern tournaments from receiving disproportionately inflated values while maintaining meaningful distinctions between small, medium, and large competitive fields.</p>

<p>The difference between a tournament containing 1,600 participants and one containing 3,000 participants does not necessarily represent a proportional increase in the difficulty of winning. Tournament structures, round counts, and elimination procedures do not scale linearly with attendance. Establishing maximum event values therefore prevents attendance from overwhelming the other characteristics of competitive achievement.</p>


<h3 id='placement-weighting'>Placement Multipliers</h3>
<hr class='title-hr'></hr>

<p>Once the base event value has been established, a player's final placement determines the proportion of that value awarded as <span style='color:#1290eb;font-weight:600;'>Legend Points</span>.</p>

<p>Placements are grouped into competitive achievement brackets. These brackets reflect the traditional significance of tournament milestones such as reaching the Top 8, Top 16, Top 32, or Top 64 of a major championship.</p>

<div style='overflow-x:auto; margin:24px 0;'>
    <table style='width:100%; border-collapse:collapse; text-align:center;'>
        <thead>
            <tr style='border-bottom:2px solid #168fdb;'>
                <th style='padding:12px;'>Final Placement</th>
                <th style='padding:12px;'>Achievement</th>
                <th style='padding:12px;'>Base Value Awarded</th>
            </tr>
        </thead>
        <tbody>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>1st</td><td>Champion</td><td>100%*</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>2nd</td><td>Finalist</td><td>85%*</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>3rd–4th</td><td>Top 4</td><td>75%*</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>5th–8th</td><td>Top 8</td><td>65%*</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>9th–16th</td><td>Top 16</td><td>50%</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>17th–32nd</td><td>Top 32</td><td>35%</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>33rd–64th</td><td>Top 64</td><td>18%</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>65th–128th</td><td>Top 128</td><td>8%</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>129th–256th</td><td>Top 256</td><td>4%</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>257th–512th</td><td>Top 512</td><td>1%</td></tr>
            <tr><td style='padding:10px;'>513th or lower</td><td>Non-scoring</td><td>0%</td></tr>
        </tbody>
    </table>
</div>

<p style='transform:scale(0.8);'><i>*Certain prestigious placements receive championship achievement multipliers in place of their standard percentages. These exceptions are detailed in the following section. All placements remain subject to the scoring cutoff applicable to the individual tournament.</i></p>

<p>The distribution of these percentages is intentionally weighted toward exceptional finishes. Reaching the uppermost standings of a championship should represent a substantially greater accomplishment than finishing within a lower scoring bracket.</p>

<p>However, the distinction between adjacent placement brackets must also be considered carefully. Pokémon TCG tournaments frequently conclude their Swiss rounds with numerous competitors possessing identical match records. Opponent win percentages and other resistance-based tiebreakers may determine whether a competitor finishes eighth, ninth, sixteenth, or seventeenth despite comparable performances throughout the tournament.</p>

<p>Accordingly, the differences between Top 8, Top 16, and Top 32 finishes are meaningful without being excessively punitive. A Top 16 finish retains 50% of the base event value, while a Top 32 finish retains 35%.</p>

<p>The methodology does not attempt to retrospectively reconstruct individual Swiss records or adjust placements according to resistance. Such information is not consistently available throughout the historical archive, and tournament structures have varied considerably between competitive seasons.</p>

<p>Final tournament placement therefore serves as the common, reproducible measurement across generations.</p>

{{graphTheory}}

<h3 id='championship-bonuses'>Championship Achievement Bonuses</h3>
<hr class='title-hr'></hr>

<p>Although consistency is an essential component of competitive greatness, championship victories occupy a distinctive position within the history of competitive Pokémon.</p>

<p>A competitor who repeatedly achieves respectable tournament finishes demonstrates sustained competitive proficiency. A competitor who wins a major championship, however, has accomplished something fundamentally different: they have concluded the competition as its champion.</p>

<p>At the highest levels of organized play, championship victories often require successful navigation of both Swiss competition and subsequent elimination rounds. The distinction between reaching the elimination stages and ultimately winning the tournament deserves additional recognition. As there are players who have consistantly dominated events for years, yet have come short of closing it out.</p>

<p><span style='color:#1290eb;font-weight:600;'>Legend Points</span> therefore incorporate championship achievement multipliers that replace the ordinary placement percentages for designated accomplishments. Without this methodology, players who consistently travel and obtain countless Top 256 finishes (simple example) easily surpass players who have won multiple championships.</p>

<h4>World Championships</h4>

<p>The World Championships occupy the highest position within the Legends Rankings. Their most distinguished placements receive fixed values that reflect their exceptional historical significance.</p>

<div style='overflow-x:auto; margin:24px 0;'>
    <table style='width:100%; border-collapse:collapse; text-align:center;'>
        <thead>
            <tr style='border-bottom:2px solid #168fdb;'>
                <th style='padding:12px;'>Placement</th>
                <th style='padding:12px;'>Multiplier</th>
                <th style='padding:12px;'><span style='color:#1290eb;font-weight:600;'>Legend Points</span></th>
            </tr>
        </thead>
        <tbody>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>1st</td><td>200%</td><td><b>200</b></td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>2nd</td><td>150%</td><td><b>150</b></td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>3rd–4th</td><td>110%</td><td><b>110</b></td></tr>
            <tr><td style='padding:10px;'>5th–8th</td><td>85%</td><td><b>85</b></td></tr>
        </tbody>
    </table>
</div>

<p style='transform:scale(0.8);'>The LP values are fixed, regardless of attendance. A World Champion always receives 200 LP.</p>

<p>A World Championship victory is consequently worth twice the maximum value of an International Championship victory. Furthermore, reaching the semifinals of the World Championships is valued above winning even the largest International Championship. (The semifinalists of each Worlds recieve an automatic invitation to the next, after all.)</p>

<p>This distinction is intentional. The World Championships represent a unique competitive achievement, and the scoring methodology preserves their position at the summit of organized play.</p>

<h4>Other Championship Bonuses</h4>
<br>
<p>Champions and finalists across all eligible championship categories receive enhanced placement multipliers, as do semifinalists at the World and International Championship levels and quarterfinalists at the World Championship level. A runner-up finish is consistently valued at 75% of the corresponding championship victory, regardless of tournament category, attendance, competitive era, or age division. This preserves the distinction between winning a prestigious championship and reaching its final while maintaining a mathematically consistent relationship across all levels of eligible organized play.</p>

<div style='overflow-x:auto; margin:24px 0;'>
    <table style='width:100%; border-collapse:collapse; text-align:center;'>
        <thead>
            <tr style='border-bottom:2px solid #168fdb;'>
                <th style='padding:12px; text-align:left;'>Achievement</th>
                <th style='padding:12px;'>Multiplier</th>
                <th style='padding:12px;'>Maximum LP</th>
            </tr>
        </thead>
        <tbody>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px; text-align:left;'>International Champion</td><td>142.8571%</td><td><b>100</b></td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px; text-align:left;'>International Finalist</td><td>107.1429%</td><td><b>75</b></td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px; text-align:left;'>National Champion</td><td>133.3333%</td><td><b>80</b></td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px; text-align:left;'>Regional / SPE Champion</td><td>133.3333%</td><td><b>60</b></td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px; text-align:left;'>Worlds Open Champion</td><td>133.3333%</td><td><b>60</b></td></tr>
            <tr style='border-bottom:1px solid #80808055;'>
    <td style='padding:10px; text-align:left;'>National Finalist</td>
    <td>100%</td>
    <td><b>60</b></td>
</tr>
            <tr style='border-bottom:1px solid #80808055;'>
    <td style='padding:10px; text-align:left;'>Regional / SPE / Worlds Open Finalist</td>
    <td>100%</td>
    <td><b>45</b></td>
</tr>
            <tr style='border-bottom:1px solid #80808055;'>
    <td style='padding:10px; text-align:left;'>International Top 4</td>
    <td>85.7143%</td>
    <td><b>60</b></td>
</tr>
        </tbody>
    </table>
</div>

<p style='transform:scale(0.8);'>The LP values shown are the maximum achievable, since the actual points depend on divisional attendance.</p>

<p>The displayed percentages are approximations of the exact mathematical ratios used by the scoring system.</p>

<p>Unlike World Championship bonuses, these multipliers operate upon attendance-dependent base event values. Consequently, winning a smaller Regional Championship receives the same proportional championship enhancement as winning a larger Regional Championship, while preserving the distinction between their competitive scales.</p>

<p>These multipliers replace the standard placement multiplier; they are not additional points awarded on top of an already calculated placement score.</p>

<h3 id='scoring-tables'>Tournament Scoring Tables</h3>
<hr class='title-hr'></hr>

<p>The following tables establish the base event values associated with each attendance threshold, together with the corresponding championship victory values.</p>

<p>Attendance refers to the number of participants within the relevant age division at the beginning of the tournament, rather than the combined attendance across all divisions or the number of available decklists.</p>

<h4>World Championships</h4>

<div style='overflow-x:auto; margin:24px 0;'>
    <table style='width:100%; border-collapse:collapse; text-align:center;'>
        <thead>
            <tr style='border-bottom:2px solid #168fdb;'>
                <th style='padding:12px;'>Placement</th>
                <th style='padding:12px;' LP Awarded</th>
            </tr>
        </thead>
        <tbody>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>1st</td><td><b>200.00</b></td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>2nd</td><td>150.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Top 4</td><td>110.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Top 8</td><td>85.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Top 16</td><td>50.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Top 32</td><td>35.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Top 64</td><td>18.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Top 128 (Modern only)</td><td>8.00</td></tr>
            <tr><td style='padding:10px;'>Top 256 (Modern only)</td><td>4.00</td></tr>
        </tbody>
    </table>
</div>

<p>World Championship results are eligible through the Top 64 in the Legacy era and through the Top 256 in the Modern era, subject to actual tournament attendance where documented. Remember that the World Championships are the ultimate culmination of the game, every player earned their spot in the attendance of this prestigious event.</p>

<h4>International Championships</h4>

<div style='overflow-x:auto; margin:24px 0;'>
    <table style='width:100%; border-collapse:collapse; text-align:center;'>
        <thead>
            <tr style='border-bottom:2px solid #168fdb;'>
                <th style='padding:12px;'>Attendance</th>
                <th style='padding:12px;'>Base LP</th>
                <th style='padding:12px;'>1st Place</th>
                <th style='padding:12px;'>2nd Place</th>
                <th style='padding:12px;'>Scoring Cutoff</th>
            </tr>
        </thead>
        <tbody>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Under 400 / Unknown</td><td>55</td><td>78.57</td><td>58.93</td><td>Top 64</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>400–799</td><td>60</td><td>85.71</td><td>64.29</td><td>Top 64</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>800–1,599</td><td>65</td><td>92.86</td><td>69.64</td><td>Top 128</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>1,600–2,047</td><td>70</td><td>100.00</td><td>75.00</td><td>Top 256</td></tr>
            <tr><td style='padding:10px;'>2,048+</td><td>70</td><td>100.00</td><td>75.00</td><td>Top 512</td></tr>
        </tbody>
    </table>
</div>

<p>International Championships maintain a minimum scoring depth of Top 64, where the actual field contains sufficient participants. This reflects their position as internationally significant competitions, even in seasons or geographical regions where attendance was comparatively modest.</p>


<h4>National Championships</h4>

<div style='overflow-x:auto; margin:24px 0;'>
    <table style='width:100%; border-collapse:collapse; text-align:center;'>
        <thead>
            <tr style='border-bottom:2px solid #168fdb;'>
                <th style='padding:12px;'>Attendance</th>
                <th style='padding:12px;'>Base LP</th>
                <th style='padding:12px;'>1st Place</th>
                <th style='padding:12px;'>Scoring Cutoff</th>
            </tr>
        </thead>
        <tbody>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Under 64 / Unknown</td><td>25</td><td>33.33</td><td>Top 8</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>64–127</td><td>30</td><td>40.00</td><td>Top 16</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>128–255</td><td>40</td><td>53.33</td><td>Top 32</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>256–511</td><td>50</td><td>66.67</td><td>Top 64</td></tr>
            <tr><td style='padding:10px;'>512+</td><td>60</td><td>80.00</td><td>Top 128</td></tr>
        </tbody>
    </table>
</div>

<p>The maximum value of a National Championship victory is established at 80 LP, recognizing the historical prestige of national titles while maintaining a distinction between National and International Championships.</p>

<h4>Regional Championships, SPEs and Worlds Opens</h4>

<div style='overflow-x:auto; margin:24px 0;'>
    <table style='width:100%; border-collapse:collapse; text-align:center;'>
        <thead>
            <tr style='border-bottom:2px solid #168fdb;'>
                <th style='padding:12px;'>Attendance</th>
                <th style='padding:12px;'>Base LP</th>
                <th style='padding:12px;'>1st Place</th>
                <th style='padding:12px;'>Standard Scoring Cutoff</th>
            </tr>
        </thead>
        <tbody>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Under 64 / Unknown</td><td>15</td><td>20.00</td><td>Top 8</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>64–127</td><td>20</td><td>26.67</td><td>Top 32*</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>128–255</td><td>25</td><td>33.33</td><td>Top 32</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>256–511</td><td>30</td><td>40.00</td><td>Top 64</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>512–1,023</td><td>35</td><td>46.67</td><td>Top 128</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>1,024–1,599</td><td>40</td><td>53.33</td><td>Top 256</td></tr>
            <tr><td style='padding:10px;'>1,600+</td><td>45</td><td>60.00</td><td>Top 512</td></tr>
        </tbody>
    </table>
</div>

<p style='transform:scale(0.8);'><i>*The scoring depth for smaller Regional Championships recognizes meaningful Top 32 accomplishments, such as a Top 32 finish within a documented field of 118 competitors. Legacy Regional Championships and Worlds Opens remain subject to a maximum scoring depth of Top 64.</i></p>

<p>The Regional Championship structure accommodates the considerable variation in Regional attendance throughout the history of the game. A Regional Championship victory remains a significant accomplishment regardless of its attendance, while larger competitions receive progressively greater weighting.</p>

<h4>Understanding Scoring Cutoffs</h4>

<p>A scoring cutoff establishes the lowest placement eligible to receive <span style='color:#1290eb;font-weight:600;'>Legend Points</span> at a particular tournament. A placement multiplier alone does not guarantee that points will be awarded.</p>

<p>For example, although a Top 256 placement ordinarily receives 4% of an event's base value, a tournament whose scoring cutoff is Top 64 will award no points to a competitor finishing 129th.</p>

<p>Scoring cutoffs ensure that points represent meaningful accomplishments relative to the scale and category of a tournament. They also prevent the accumulation of points through participation alone.</p>

<p>Where attendance is documented, the scoring cutoff cannot exceed the number of participants in the relevant division. Historical era restrictions may further reduce the maximum scoring depth shown in the tables above.</p>


<h3 id='calculating-points'>Calculating Legend Points</h3>
<hr class='title-hr'></hr>

<p>The mathematical calculation of <span style='color:#1290eb;font-weight:600;'>Legend Points</span> is deliberately straightforward. Once tournament eligibility, attendance, final placement, and the applicable scoring cutoff have been established, the result can be calculated through a single multiplication.</p>

<div style='margin:24px 0; padding:22px; border:1px solid #80808055; border-radius:8px; text-align:center;'>
    <p style='font-size:1.2em; margin:0;'><b><span style='color:#1290eb;font-weight:600;'>Legend Points</span> = Base Event Value × Placement Multiplier</b></p>
    <p style='margin:12px 0 0;'><i>Where a championship achievement multiplier applies, it replaces the standard placement multiplier.</i></p>
</div>

<p>For a Regional Championship with 1,690 Masters Division competitors, the base event value is 45 LP. A competitor finishing twelfth falls within the Top 16 placement bracket and therefore receives 50% of that value.</p>

<p><b>45 × 0.50 = 22.50 LP</b></p>

<p>At an International Championship with 3,752 Masters Division competitors, the base event value is 70 LP. A competitor finishing 121st falls within the Top 128 placement bracket, receiving 8% of the value.</p>

<p><b>70 × 0.08 = 5.60 LP</b></p>

<p>Both accomplishments receive recognition, but the difference in placement remains a significant determining factor in their respective values.</p>

<h4>A Historical Championship Example</h4>
<br>
<p>Consider two Regional Championship victories achieved during different competitive seasons.</p>

<p>The <a href='/tournaments/2017_COLLINSVILLE'>2017 Collinsville Regional Championships</a> had 705 Masters Division competitors. Under the Regional Championship attendance structure, this corresponds to a base event value of 35 LP.</p>

<p>The championship multiplier for a Regional victory is derived from the ratio between its maximum championship value of 60 LP and its maximum base event value of 45 LP.</p>

<p><b>60 ÷ 45 = 1.333333...</b></p>

<p>Accordingly, the value of winning the 2017 Collinsville Regional Championships is:</p>

<p><b>35 × (60 ÷ 45) = 46.67 LP</b></p>

<p>By comparison, the <a href='/tournaments/2027_LAS-VEGAS'>2027 Las Vegas Regional Championships</a> had 2,876 Masters Division competitors, corresponding to the maximum Regional Championship base event value of 45 LP.</p>

<p><b>45 × (60 ÷ 45) = 60.00 LP</b></p>

<p>Despite taking place a decade apart, both championship victories receive the same proportional championship enhancement. The difference between their respective values of 46.67 LP and 60.00 LP arises exclusively from their attendance tiers, rather than the competitive eras in which they occurred.</p>

<p>Although the Las Vegas Regional Championships attracted more than four times as many competitors as the Collinsville Regional Championships, its championship victory is valued approximately 28.57% higher. This illustrates the deliberate use of capped attendance-based weighting to recognize the increased scale of modern competitions without disproportionately diminishing the significance of historical accomplishments.</p>

<p>This also explains why certain championship victories produce fractional Legend Point values. These decimals are the mathematical consequence of applying a consistent proportional weighting across different tournament sizes, rather than assigning unrelated championship values to each attendance threshold.</p>

<h4>Comparing Major Accomplishments</h4>
<br>
<p>The following table illustrates the relationship between several distinguished tournament accomplishments when the relevant tournaments occupy their maximum attendance tiers.</p>

<p>International and National Championship finalists, alongside the winners of all other eligible championship categories, receive enhanced placement multipliers. At the World, International, and National Championship levels, a runner-up finish is consistently valued at 75% of the corresponding championship victory. This preserves the distinction between winning a prestigious championship and reaching its final while maintaining a proportional relationship across the three highest levels of organized play.</p>

<div style='overflow-x:auto; margin:24px 0;'>
    <table style='width:100%; border-collapse:collapse;'>
        <thead>
            <tr style='border-bottom:2px solid #168fdb;'>
                <th style='padding:12px; text-align:left;'>Accomplishment</th>
                <th style='padding:12px; text-align:right;'>Maximum LP</th>
            </tr>
        </thead>
        <tbody>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>World Champion</td><td style='text-align:right; padding:10px;'><b>200.00</b></td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>World Championship Finalist</td><td style='text-align:right; padding:10px;'>150.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>World Championship Top 4</td><td style='text-align:right; padding:10px;'>110.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>International Champion</td><td style='text-align:right; padding:10px;'>100.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>World Championship Top 8</td><td style='text-align:right; padding:10px;'>85.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>National Champion</td><td style='text-align:right; padding:10px;'>80.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>International Championship Finalist</td><td style='text-align:right; padding:10px;'>75.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Regional Champion</td><td style='text-align:right; padding:10px;'>60.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>National Finalist</td><td style='text-align:right; padding:10px;'>60.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>International Championship Top 4</td><td style='text-align:right; padding:10px;'>60.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>World Championship Top 16</td><td style='text-align:right; padding:10px;'>50.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Regional Finalist</td><td style='text-align:right; padding:10px;'>45.50</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>International Championship Top 8</td><td style='text-align:right; padding:10px;'>45.50</td></tr>
            <tr><td style='padding:10px;'>Regional Championship Top 8</td><td style='text-align:right; padding:10px;'>29.25</td></tr>
        </tbody>
    </table>
</div>

<p style='transform:scale(0.8);'>*For the purposes of this comparison, Regional Championship values also apply to Special Events, Special Championships, and Worlds Opens, as all three tournament classifications share an identical scoring structure.</p>

<p>These relationships demonstrate the deliberate balance between tournament prestige and placement significance. An exceptional accomplishment at the World Championships may outweigh a championship victory at another level of organized play, while winning a Regional Championship remains more valuable than an Top 8 finish at an International Championship.</p>

<h4>Numerical Precision</h4>
<br>
<p>Individual tournament scores are rounded to the nearest hundredth of a Legend Point. Internally, these values are represented as whole hundredths, allowing scores to be accumulated consistently without introducing floating-point discrepancies into player totals and ranking comparisons.</p>

<p>Career and peak performance scores are calculated from these individual rounded tournament values.</p>


<h3 id='historical-eras'>Modern and Legacy Eras</h3>
<hr class='title-hr'></hr>

<p>Although the principal ambition of the Legends Rankings is to recognize competitive accomplishments throughout the entirety of the game's documented history, meaningful historical comparisons also require the ability to examine distinct periods of organized play.</p>

<p>PTCG Legends therefore provides three historical perspectives:</p>

<ul style='margin-left:25px;'>
    <li><b>All-Time:</b> Includes eligible accomplishments from every documented competitive season.</li><br>
    <li><b>Modern:</b> Includes accomplishments from the 2017 competitive season onward.</li><br>
    <li><b>Legacy:</b> Includes accomplishments from the 2016 competitive season and earlier.</li>
</ul>
<br>
<p>As made popular by Limitless, the distinction between the Modern and Legacy eras corresponds to the restructuring of organized play surrounding the 2017 competitive season, including the introduction of International Championships, the evolution of the Regional Championship circuit and cash payouts.</p>

<p>Era classification is determined by the competitive season to which a tournament belongs, rather than exclusively by its calendar date. A Regional Championship conducted during the autumn of 2016 as part of the 2017 competitive season is therefore classified within the Modern era.</p>

<p>These classifications do not establish an inherent preference for one generation of competitors over another. They instead provide additional historical context and allow accomplishments to be examined within more comparable competitive environments.</p>

<h4>Historical Scoring Depth</h4>
<br>
<p>Legacy competitions are subject to additional placement restrictions reflecting the generally smaller scale and different competitive structures of historical tournaments.</p>

<p>World Championships, Regional Championships, Worlds Opens, and Special Championships from the Legacy era award points no deeper than Top 64. Other eligible Legacy championship categories award points no deeper than Top 128.</p>

<p>Modern tournaments may award points through Top 512 when their tournament category and attendance justify such a scoring depth. Modern World Championships remain limited to Top 256.</p>

<p>These restrictions affect the number of eligible placements, not the historical value of the base event itself. A historical championship victory does not receive an arbitrary reduction simply because it occurred before the Modern era.</p>
<h4>2002 World Championships</h4>
<br>
<p>The 2002 Pokémon TCG World Championships, organized by Wizards of the Coast, represent a unique and important chapter in the game's competitive history. As the first officially designated World Championships, the event must be recognized within the Legend Points system.</p>

<p>However, significant structural differences distinguish this tournament from the World Championships held by TPCi in 2004 onward, including restricted age eligibility, limited global representation, and the absence of a conventional Masters Division.</p>

<p>To acknowledge its historical significance while accounting for these differences, results from the 2002 World Championships receive 50% of the standard World Championship Legend Points values. For ranking purposes, the accompanying Wizards' Professor Challenge is recognized as the historical equivalent of the Masters Division, as no conventional championship division was available to players aged 15 and older. This exception applies exclusively to the 2002 World Championships and does not extend to other Professor tournaments in our database.</p>

{{seniorsPlaying}}

<h3 id='age-divisions'>Ranking Across Age Divisions</h3>
<hr class='title-hr'></hr>

<p>One of the defining characteristics of competitive Pokémon is its age-based division structure. Unlike many competitive games, Pokémon provides distinct competitive environments for younger players while allowing them to progress through multiple divisions over the course of their careers.</p>

<p>A competitor may begin participating in organized play as a Junior, achieve substantial success as a Senior, and subsequently establish a distinguished career within the Masters Division.</p>

<p>To disregard accomplishments achieved during the earlier stages of such a career would be to disregard a meaningful portion of that player's competitive history.</p>

<p><span style='color:#1290eb;font-weight:600;'>Legend Points</span> therefore recognize accomplishments within all three principal age divisions:</p>

<ul style='margin-left:25px;'>
    <li>Masters Division</li><br>
    <li>Senior Division</li><br>
    <li>Junior Division</li>
</ul>
<br>
<p>Historical "Older Senior" and "Younger Senior" divisions are incorporated into the Senior Division ranking category, allowing these accomplishments to remain represented within the modern division framework.</p>

<p>The scoring methodology does not impose an arbitrary age-based penalty. A Junior Division World Champion receives the same World Championship victory value as a Senior or Masters Division World Champion.</p>

<p>Each has achieved the highest available competitive distinction within their respective age division.</p>

<p>Nevertheless, tournament attendance is calculated independently for each division. A Regional Championship containing 1,690 Masters, 250 Seniors, and 90 Juniors does not assign an identical base event value to all three divisions.</p>

<p>Under the Regional Championship attendance structure, these hypothetical fields would produce the following values:</p>

<div style='overflow-x:auto; margin:24px 0;'>
    <table style='width:100%; border-collapse:collapse; text-align:center;'>
        <thead>
            <tr style='border-bottom:2px solid #168fdb;'>
                <th style='padding:12px;'>Division</th>
                <th style='padding:12px;'>Attendance</th>
                <th style='padding:12px;'>Base LP</th>
                <th style='padding:12px;'>Champion LP</th>
            </tr>
        </thead>
        <tbody>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Masters</td><td>1,690</td><td>45</td><td>60.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Seniors</td><td>250</td><td>25</td><td>33.33</td></tr>
            <tr><td style='padding:10px;'>Juniors</td><td>90</td><td>20</td><td>26.67</td></tr>
        </tbody>
    </table>
</div>

<p>The difference arises from competitive scale, not from the age of the competitors. If two divisions contain equivalent attendance and belong to the same tournament category, their equivalent placements receive equivalent Legend Point values.</p>

<p>Users may examine rankings exclusively within an individual division or select the combined "All Divisions" perspective. The combined perspective recognizes accomplishments accumulated throughout a player's entire competitive journey, including achievements made before progressing into the Masters Division.</p>

<p>It is important to recognize that this does not establish that competitive difficulty is identical across age divisions. Rather, the methodology recognizes accomplishment relative to the competitive environment in which a player was eligible to participate.</p>

<p>The Masters Division ranking serves as the principal default perspective on the Legends Rankings, while the other division filters provide equally accessible opportunities to examine different competitive populations.</p>

<p>On individual player profiles, the division selectors allow users to distinguish between a player's division-specific achievements and their combined career accomplishments.</p>


<h3 id='ranking-methods'>Career and Peak Performance Rankings</h3>
<hr class='title-hr'></hr>

<p>Perhaps the most significant challenge in establishing a historical ranking system is determining how to compare longevity with exceptional individual accomplishments.</p>

<p>A player who competes consistently for fifteen years may accumulate substantially more tournament results than a player whose competitive career lasted only three years. However, the latter may have achieved several of the most remarkable accomplishments in the history of the game.</p>

<p>Neither career longevity nor concentrated competitive excellence should be disregarded. Accordingly, the Legends Rankings provide four complementary ranking methodologies.</p>

<h4>Career Rankings</h4>
<br>
<p>The Career ranking (default) represents the sum of every eligible Legend Point accomplishment achieved by a player within the selected historical era and age division.</p>

<div style='margin:20px 0; padding:18px; border:1px solid #80808055; border-radius:8px; text-align:center;'>
    <b>Career LP = Sum of all eligible tournament scores</b>
</div>

<p>There is no maximum number of results that may contribute toward a player's Career ranking. This perspective rewards sustained competitive success, longevity, and the cumulative achievements of a player's documented competitive history.</p>

<p>Career rankings are particularly useful when examining players who have maintained exceptional competitive performance across numerous seasons and metagames.</p>

<p>However, cumulative scoring necessarily favors competitors with greater opportunities to attend tournaments. The Career ranking should therefore be interpreted as a measurement of accumulated achievement, rather than an isolated measurement of competitive ability.</p>

<h4>Best 3 Peak Performance Rankings</h4>
<br>
<p>The "Best 3" ranking evaluates a player's three highest-valued individual tournament accomplishments.</p>

<p>This perspective emphasizes the absolute pinnacle of a player's competitive career. It substantially reduces the influence of tournament frequency and provides an opportunity to compare competitors whose careers differ considerably in length.</p>

<p>A player who has won three World Championships, for example, would receive 600 LP within the Best 3 ranking.</p>

<p>Additional accomplishments would not increase this score unless they displaced one of the three results already contributing toward it.</p>

<h4>Best 10 Peak Performance Rankings</h4>
<br>
<p>The "Best 10" ranking evaluates a player's ten highest-valued tournament accomplishments.</p>

<p>This methodology establishes a balance between extraordinary individual performances and the ability to reproduce distinguished results. It rewards competitors who have achieved sustained excellence without allowing an unlimited number of lower-valued results to dominate the comparison.</p>

<h4>Best 20 Peak Performance Rankings</h4>
<br>
<p>The "Best 20" ranking extends this perspective to a player's twenty highest-valued tournament accomplishments.</p>

<p>It provides greater recognition of long-term competitive consistency while retaining a defined upper limit on the number of contributing results.</p>

<p>Best 20 is particularly valuable when comparing established competitive veterans whose careers encompass numerous championship-level performances.</p>

<h4>A Comparative Example</h4>
<br>
<p>Consider two hypothetical competitors.</p>

<p>Player A has won three World Championships but possesses no additional scoring results. Player B has won four maximum-value International Championships, ten maximum-value Regional Championships, and achieved twenty additional Top 32 finishes at maximum-value Regional Championships.</p>

<p>Their ranking scores would be calculated as follows:</p>

<div style='overflow-x:auto; margin:24px 0;'>
    <table style='width:100%; border-collapse:collapse; text-align:center;'>
        <thead>
            <tr style='border-bottom:2px solid #168fdb;'>
                <th style='padding:12px;'>Ranking Method</th>
                <th style='padding:12px;'>Player A</th>
                <th style='padding:12px;'>Player B</th>
            </tr>
        </thead>
        <tbody>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Career</td><td>600.00</td><td><b>1,315.00</b></td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Best 3</td><td><b>600.00</b></td><td>300.00</td></tr>
            <tr style='border-bottom:1px solid #80808055;'><td style='padding:10px;'>Best 10</td><td>600.00</td><td><b>760.00</b></td></tr>
            <tr><td style='padding:10px;'>Best 20</td><td>600.00</td><td><b>1,094.50</b></td></tr>
        </tbody>
    </table>
</div>

<p>Player B possesses the greater cumulative competitive record, having achieved a remarkable collection of championship victories and additional distinguished finishes. Player A, however, possesses the greater concentration of exceptional accomplishments when examining only the three highest-valued results.</p>

<p>Both conclusions are meaningful. Neither ranking methodology invalidates the other.</p>

<p>Providing multiple perspectives allows the community to explore these distinctions rather than requiring every interpretation of competitive greatness to conform to a single cumulative score.</p>

<p>Peak performance rankings select results according to their Legend Point value, not their chronological order. The contributing tournaments do not need to have occurred consecutively or within the same competitive season.</p>

<p>If a player possesses fewer than three, ten, or twenty eligible results, the relevant peak performance ranking simply incorporates every available eligible result. Missing results do not incur a penalty.</p>


<h3 id='ranking-interpretation'>Interpreting the Legends Rankings</h3>
<hr class='title-hr'></hr>

<p>The combination of three historical perspectives, four division perspectives, and four ranking methodologies establishes forty-eight distinct ranking configurations.</p>

<p>Each configuration evaluates players independently according to its selected criteria. A player's All-Time Masters Career ranking may therefore differ substantially from their Modern Masters Best 3 ranking or their All Divisions Best 20 ranking.</p>

<p>When an era or division is selected, only accomplishments belonging to that selection contribute toward the corresponding ranking. Peak performance results are selected from within those eligible accomplishments.</p>

<p>Players possessing identical scores share the same numerical ranking position. For example, if two competitors are tied for second place, the following competitor occupies fourth place.</p>

<p>Players without a positive eligible score within a particular ranking configuration are not assigned a ranked position within that configuration.</p>

<p>It is also possible for a player's Career and Best 20 scores to be identical while their numerical ranking positions differ. Although that player may possess fewer than twenty scoring results, other competitors within the ranking may possess substantially more. Restricting those competitors to their twenty highest-valued accomplishments can alter the relative ordering of the leaderboard.</p>

<p>Similarly, an individual player's total <span style='color:#1290eb;font-weight:600;'>Legend Points</span> may remain unchanged while their numerical ranking changes. New tournament results, historical discoveries, attendance corrections, and improvements to other players' records can all influence their relative position.</p>

<p>A Legends Ranking is therefore best understood as a player's position within a defined collection of documented accomplishments, evaluated according to a particular methodological perspective.</p>

<p>It is not a prediction of how that player would perform against another competitor in a hypothetical match.</p>

{{worlds04}}

<h3 id='historical-accuracy'>Historical Accuracy and Limitations</h3>
<hr class='title-hr'></hr>

<p>Any historical ranking methodology is necessarily dependent upon the quality and completeness of its underlying records.</p>

<p>One of the principal ambitions of PTCG Legends is to preserve competitive Pokémon history as comprehensively as possible. Nevertheless, historical tournament documentation is not uniform. Earlier competitive seasons frequently lack complete standings, attendance figures, decklists, and other information that has become more readily available in contemporary organized play.</p>

<p>Consequently, a player's documented <span style='color:#1290eb;font-weight:600;'>Legend Point</span> total should not necessarily be interpreted as a complete representation of every accomplishment achieved throughout their competitive career.</p>

<h4>Unknown Tournament Attendance</h4>
<br>
<p>When reliable attendance information is unavailable, an eligible tournament is assigned the lowest attendance-based value within its respective category.</p>

<p>This conservative approach ensures that documented accomplishments are not disregarded entirely while avoiding the inflation of scores through unsupported attendance estimates.</p>

<p>The World Championships remain an exception, retaining their fixed base event value regardless of whether historical attendance information is available.</p>

<p>The number of documented tournament results is not automatically treated as the total attendance. A historical tournament may have contained hundreds of competitors despite only its Top 8 or Top 16 standings having been preserved and archived on PTCG Legends.</p>

<p>Where additional attendance information is subsequently discovered, the tournament may be reevaluated according to its correct attendance tier. Such a correction may alter both the points awarded to individual competitors and the depth of eligible scoring placements. Adding a new importance to our <a href='/archive-updates'>Archive Updates</a> page, where we announce when new results have been discovered.</p>

<h4>Incomplete Historical Standings</h4>
<br>
<p>The absence of a documented result does not establish that an accomplishment did not occur.</p>

<p>Historical competitors may have achieved numerous distinguished tournament finishes that have not yet been recovered. This limitation is particularly relevant to earlier generations, geographical regions with limited surviving documentation, and competitions whose standings were never comprehensively published. (Tord Reklev is technically a 20+ time Regional Champion...)</p>

<p>PTCG Legends continues to expand its historical archive in an effort to reduce these disparities. If you'd like to help, join our <a href='https://discord.com/invite/P8vKM8REr4' target='_blank' rel='noopener noreferrer'>Discord</a> and / or <a href='mailto:ptcglegends@gmail.com'>email us</a>!</p>

<h4>Player Identification</h4>
<br>
<p>Accurately associating tournament results with individual competitors presents an additional historical challenge. Variations in spelling, diacritical marks, nationality, abbreviated surnames, and changes to publicly available player information may result in accomplishments being recorded under separate player profiles.</p>

<p>This issue is particularly relevant to Junior and Senior Division competitors, whose publicly available tournament results may contain abbreviated surnames.</p>

<p>Where player identities can be reliably established, records may be consolidated to more accurately represent the competitor's career. Duplicate scoring results associated with the same tournament and division are prevented from contributing multiple times following such consolidation.</p>

<p>However, the preservation of historical accuracy requires caution. Results should not be attributed to an individual solely because their name resembles that of another competitor.</p>

<h3 id='transparency'>Transparency and Continued Development</h3>
<hr class='title-hr'></hr>

<p>A central objective of the Legends Rankings is to ensure that competitive accomplishments remain individually identifiable and mathematically accountable.</p>

<p>Rather than presenting players with an unexplained numerical score, PTCG Legends provides a breakdown of the <span style='color:#1290eb;font-weight:600;'>Legend Points</span> associated with individual tournament results on player profiles.</p>

<p>Users may examine the tournaments contributing toward a player's competitive record, sort accomplishments according to their Legend Point values, and explore the relationship between individual performances and cumulative career totals.</p>

<p>A result displaying 0.00 LP does not necessarily represent an unsuccessful tournament performance. The result may belong to a tournament category not presently incorporated into the ranking methodology, fall outside the applicable scoring cutoff, or otherwise fail to satisfy the current eligibility requirements.</p>

<p>Such results remain part of the historical archive and retain their significance independently of their contribution toward the Legends Rankings.</p>

<p>As additional historical information becomes available, existing tournament scores and player rankings are automatically recalculated. Newly recovered accomplishments may introduce previously unranked competitors, while corrected attendance information or consolidated player identities may alter established rankings.</p>

<p>The scoring methodology itself may also undergo refinement as additional historical tournament categories are evaluated and the relationship between different competitive environments becomes better understood.</p>

<p>Such developments should be guided by consistency, historical context, and the transparent application of established principles rather than by the desire to produce a predetermined ranking outcome.</p>

<p><i><span style='color:#1290eb;font-weight:600;'>Legend Points</span> are an independent analytical framework developed by PTCG Legends. They are not official Play! Pokémon Championship Points, do not determine qualification for the World Championships, and are not affiliated with or endorsed by The Pokémon Company International.</i></p>

{{walkinInNats}}

<h3 id='conclusion'>Closing Remarks</h3>
<hr class='title-hr'></hr>

<p>The history of competitive Pokémon is considerably greater than the results of its most recent competitive season. It encompasses generations of players, countless tournament experiences, evolving strategic environments, and accomplishments whose significance continues long after the competitions themselves have concluded.</p>

<p>The Legends Rankings represent an effort to preserve that history through a common, accessible, and transparent analytical framework.</p>

<p>By recognizing tournament prestige, competitive scale, final placement, championship victories, career longevity, and concentrated peak performance, <span style='color:#1290eb;font-weight:600;'>Legend Points</span> provide multiple perspectives through which the accomplishments of competitive Pokémon players may be understood.</p>

<p>A player who dominated the early years of organized play should not disappear from historical consideration simply because contemporary tournaments attract larger audiences. A competitor who established an extraordinary record throughout the Junior and Senior Divisions should not have those accomplishments disregarded upon entering the Masters Division. Equally, the achievements of modern competitors navigating unprecedented tournament fields deserve appropriate recognition.</p>

<p>Competitive greatness is not defined exclusively by the number of championships won, the number of tournaments attended, or the duration of a player's career. Each of these characteristics contributes to a broader understanding of accomplishment, and each deserves consideration within its appropriate context.</p>

<p>Ultimately, the purpose of <span style='color:#1290eb;font-weight:600;'>Legend Points</span> is not to bring an end to discussions concerning the greatest players in Pokémon TCG history. It is to provide those discussions with a stronger historical foundation.</p>

<p>Every championship, every distinguished finish, and every recovered historical result contributes another piece to the collective history of the game.</p>

<p><b>Preserving that history, and recognizing the legendary competitors who helped create it, remains the fundamental purpose of PTCG Legends.</b></p>

<p>View the New Page: <a href='/players'>Legends Rankings</a></p>
`
};

export default legendPointsArticle;
