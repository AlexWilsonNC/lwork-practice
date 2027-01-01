import regional25 from '../assets/event-logo/regionals-2025.png';
import regionals from '../assets/event-logo/regionals-hd.png';
import internats25 from '../assets/event-logo/internats-2025.png';
import speSeries from '../assets/profile-pics/play-pokemon-logo.png';
import worldsOpen from '../assets/profile-pics/play-pokemon-logo.png';
import worlds from '../assets/event-logo/worlds-hd.png';
import premierBallLeague from '../assets/event-logo/premier-ball-league.png';
import malaysiaChampionships from '../assets/event-logo/ch-malaysia.png';
import hongkongChampionships from '../assets/event-logo/ch-hongkong.png';
import indonesiaChampionships from '../assets/event-logo/ch-indonesia.png';
import philippenesChampionships from '../assets/event-logo/ch-philippenes.png';
import singaporeChampionships from '../assets/event-logo/ch-singapore.png';
import taiwanChampionships from '../assets/event-logo/ch-taiwan.png';
import thailandChampionships from '../assets/event-logo/ch-thailand.png';
import japanChampionships from '../assets/event-logo/jp-nationals.png';
import ogInternats from '../assets/event-logo/internats-logo.png';
import koreaLeague from '../assets/event-logo/korean-league.png';
import wotcWorlds from '../assets/event-logo/worlds-2002.png';
import worldsOten from '../assets/event-logo/2010worlds.png';
import worldsOnine from '../assets/event-logo/2009worlds.jpg';
import worldsOeight from '../assets/event-logo/2008worlds.png';
import worldsOSeven from '../assets/event-logo/2007worlds.png';
import worldsOsix from '../assets/event-logo/2006worlds.png';
import worldsOfive from '../assets/event-logo/2005worlds.png';
import worldsOfour from '../assets/event-logo/2004worlds.png';
import nationals from '../assets/event-logo/nats-logo.png';
import oldNationals from '../assets/event-logo/old-nats-logo.png';
import oFourNationals from '../assets/event-logo/nats-logo-04.png';
import retro from '../assets/event-logo/retro.png';
import stadiumChallenge from '../assets/event-logo/stadium-challenge-wotc.png';
import fourStadiumChallenge from '../assets/event-logo/old-stadium-challenge.png';
import superTrainerShowdown from '../assets/event-logo/super-trainer-showdown-logo.png';
import megaTropicalBattle from '../assets/event-logo/mega-tropical-battle.png';
import championsLeague from '../assets/event-logo/champions-league.png';
import championshipSeries27 from '../assets/event-logo/2027-championship-series.webp';
import ptcgo from '../assets/event-logo/ptcgo.png';

import argentina from '../assets/flags/argentina.png';
import australia from '../assets/flags/australia.png';
import austria from '../assets/flags/austria.png';
import belarus from '../assets/flags/belarus.png';
import belgium from '../assets/flags/belgium.png';
import brazil from '../assets/flags/brazil.png';
import canada from '../assets/flags/canada.png';
import chile from '../assets/flags/chile.png';
import china from '../assets/flags/china.png';
import colombia from '../assets/flags/colombia.png';
import costaRica from '../assets/flags/costa-rica.png';
import croatia from '../assets/flags/croatia.png';
import czechia from '../assets/flags/czech-republic.png';
import denmark from '../assets/flags/denmark.png';
import ecuador from '../assets/flags/ecuador.png';
import elSalvador from '../assets/flags/el-salvador.png';
import finland from '../assets/flags/finland.png';
import france from '../assets/flags/france.png';
import germany from '../assets/flags/germany.png';
import guatemala from '../assets/flags/guatemala.png';
import hongKong from '../assets/flags/hong-kong.png';
import indonesia from '../assets/flags/indonesia.png';
import italy from '../assets/flags/italy.png';
import japan from '../assets/flags/japan.png';
import southKorea from '../assets/flags/korea.png';
import malaysia from '../assets/flags/malaysia.png';
import mexico from '../assets/flags/mexico.png';
import netherlands from '../assets/flags/netherlands.png';
import newZealand from '../assets/flags/new-zealand.png';
import norway from '../assets/flags/norway.png';
import panama from '../assets/flags/panama.png';
import peru from '../assets/flags/peru.png';
import philippines from '../assets/flags/philippines.png';
import poland from '../assets/flags/poland.png';
import portugal from '../assets/flags/portugal.png';
import puertoRico from '../assets/flags/puerto-rico.png';
import russia from '../assets/flags/russia.png';
import singapore from '../assets/flags/singapore.png';
import slovakia from '../assets/flags/slovakia.png';
import southAfrica from '../assets/flags/south-africa.png';
import spain from '../assets/flags/spain.png';
import sweden from '../assets/flags/sweden.png';
import switzerland from '../assets/flags/switzerland.png';
import taiwan from '../assets/flags/taiwan.png';
import thailand from '../assets/flags/thailand.png';
import usa from '../assets/flags/usa.png';
import uk from '../assets/flags/uk.png';
import uae from '../assets/flags/united-arab-emirates.png';
import paraguay from '../assets/flags/paraguay.png';
import unknown from '../assets/flags/unknown.png';
import online from '../assets/flags/wifi.png';

const tournamentList = [
    {
        "id": "2027_WORLDS",
        "name": "World Championships 2027",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 13, 2027",
        "flag": singapore,
        "location": "Singapore",
        "results": false
    },
    {
        "id": "2024_SAO-PAULO",
        "name": "São Paulo Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Apr 20, 2024",
        "flag": brazil,
        "location": "São Paulo, Brazil",
    },
    {
        "id": "2024_MALAYSIA_CH",
        "name": "Malaysia Championships",
        "eventType": "asiachampionship",
        "eventLogo": malaysiaChampionships,
        "date": "Jun 29, 2024",
        "flag": malaysia,
        "location": "Malaysia",
    },
    {
        "id": '2024_NAIC/masters',
        "name": "NAIC 2024",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Jun 7, 2024",
        "flag": usa,
        "location": "New Orleans, Louisiana"
    },
    {
        "id": '2024_EUIC/masters',
        "name": "EUIC 2024",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Apr 5, 2024",
        "flag": usa,
        "location": "London, United Kingdom"
    },
    {
        "id": "2024_LAIC/masters",
        "name": "LAIC 2024",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Nov 17, 2023",
        "flag": brazil,
        "location": "São Paulo, Brazil",
    },
    {
        "id": "2024_ORLANDO",
        "name": "Orlando Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "April 12, 2024",
        "flag": usa
    },
    {
        "id": "2024_VANCOUVER",
        "name": "Vancouver Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 22, 2024",
        "flag": canada
    },
    {
        "id": "2024_GOIANIA",
        "name": "Goiânia Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 9, 2024",
        "flag": brazil
    },
    {
        "id": "2024_DORTMUND",
        "name": "Dortmund Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Feb 10, 2024",
        "flag": germany
    },
    {
        "id": "2024_KNOXVILLE",
        "name": "Knoxville Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Feb 2, 2024",
        "flag": usa
    },
    {
        "id": "2024_MELBOURNE",
        "name": "Melbourne Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Feb 3, 2024",
        "flag": australia
    },
    {
        "id": "2024_LIVERPOOL",
        "name": "Liverpool Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jan 27, 2024",
        "flag": uk
    },
    {
        "id": "2024_CHARLOTTE",
        "name": "Charlotte Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jan 19, 2024",
        "flag": usa
    },
    {
        "id": "2024_BRISBANE",
        "name": "Brisbane Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Nov 25, 2023",
        "flag": australia
    },
    {
        "id": "2024_TORONTO",
        "name": "Toronto Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Oct 27, 2023",
        "flag": canada
    },
    {
        "id": "2024_LILLE",
        "name": "Lille Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Oct 21, 2023",
        "flag": france
    },
    {
        "id": "2024_PORTLAND",
        "name": "Portland Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jan 5, 2024",
        "flag": usa
    },
    {
        "id": "2024_SACRAMENTO",
        "name": "Sacramento Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Oct 13, 2023",
        "flag": usa
    },
    {
        "id": "2024_PEORIA",
        "name": "Peoria Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Oct 6, 2023",
        "flag": usa
    },
    {
        "id": "2024_SAN-ANTONIO",
        "name": "San Antonio Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Dec 15, 2023",
        "flag": usa
    },
    {
        "id": "2024_CURITIBA",
        "name": "Curitiba Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Sep 23, 2023",
        "flag": brazil
    },
    {
        "id": "2024_PITTSBURGH",
        "name": "Pittsburgh Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Sep 8, 2023",
        "flag": usa
    },
    {
        "id": "2024_BARCELONA",
        "name": "Barcelona Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Sep 16, 2023",
        "flag": spain
    },
    {
        "id": "2024_STUTTGART",
        "name": "Stuttgart Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Dec 9, 2023",
        "flag": germany
    },
    {
        "id": "2024_GDANSK",
        "name": "Gdańsk Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Nov 25, 2023",
        "flag": poland
    },
    {
        "id": "2024_UTRECHT",
        "name": "Utrecht Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Mar 2, 2024",
        "flag": netherlands
    },
    {
        "id": "2024_PERTH",
        "name": "Perth Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Apr 13, 2024",
        "flag": australia
    },
    {
        "id": '2024_NAIC_2014_RETRO/all',
        "name": "NAIC Retro Celebration (2014)",
        "eventType": "retro",
        "eventLogo": retro,
        "date": "Jun 9, 2024",
        "flag": usa,
        "location": "New Orleans, Louisiana"
    },
    {
        "id": '2024_NAIC_2010_RETRO/all',
        "name": "NAIC Retro Celebration (2010)",
        "eventType": "retro",
        "eventLogo": retro,
        "date": "Jun 6, 2024",
        "flag": usa,
        "location": "New Orleans, Louisiana"
    },
    {
        "id": '2024_WORLDS/masters',
        "name": "World Championships 2024",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 16, 2024",
        "flag": usa,
        "location": "Honolulu, Hawaii",
        "registrationTime": "2024-07-01T19:00:00-05:00",
        "registrationLink": "https://worlds.pokemon.com/en-us/",

    },
    {
        "id": '2025_BALTIMORE/masters',
        "name": "Baltimore Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Sep 14, 2024",
        "flag": usa,
        "location": "Baltimore, Maryland",
        "registrationTime": "2024-07-31T19:00:00-05:00",
        "registrationLink": "https://rk9.gg/events/pokemon",
    },
    {
        "id": '2025_DORTMUND/masters',
        "name": "Dortmund Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Sep 28, 2024",
        "flag": germany,
        "location": "Dortmund, Germany"
    },
    {
        "id": '2025_JOINVILLE/masters',
        "name": "Joinville Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Sep 28, 2024",
        "flag": brazil,
        "location": "Joinville, Brazil"
    },
    {
        "id": '2025_LIMA/masters',
        "name": "Lima Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Oct 5, 2024",
        "flag": peru,
        "location": "Lime, Peru"
    },
    {
        "id": '2025_LILLE/masters',
        "name": "Lille Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Oct 19, 2024",
        "flag": france,
        "location": "Lille, France"
    },
    {
        "id": '2025_GDANSK/masters',
        "name": "Gdańsk Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Nov 2, 2024",
        "flag": poland,
        "location": "Gdańsk, Poland"
    },
    {
        "id": '2025_BUENOS_AIRES/masters',
        "name": "Buenos Aires Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Nov 9, 2024",
        "flag": argentina,
        "location": "Buenos Aires, Argentina"
    },
    {
        "id": '2025_SACRAMENTO/masters',
        "name": "Sacramento Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Nov 22, 2024",
        "flag": usa,
        "location": "Sacramento, California"
    },
    {
        "id": '2025_STUTTGART/masters',
        "name": "Stuttgart Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Nov 30, 2024",
        "flag": germany,
        "location": "Stuttgart, Germany"
    },
    {
        "id": '2025_BOGOTA/masters',
        "name": "Bogotá Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Dec 7, 2024",
        "flag": colombia,
        "location": "Bogotá, Colombia"
    },
    {
        "id": '2025_TORONTO/masters',
        "name": "Toronto Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Dec 13, 2024",
        "flag": canada,
        "location": "Toronto, Canada"
    },
    {
        "id": '2025_LAIC/masters',
        "name": "LAIC 2025",
        "eventType": "internationals",
        "eventLogo": internats25,
        "date": "Nov 15, 2024",
        "flag": brazil,
        "location": "São Paulo, Brazil"
    },
    {
        "id": "2026_LAIC",
        "name": "LAIC 2026",
        "eventType": "internationals",
        "eventLogo": internats25,
        "date": "Nov 21, 2025",
        "flag": brazil,
        "location": "São Paulo, Brazil"
    },
    {
        "id": '2025_LOUISVILLE/masters',
        "name": "Louisville Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Oct 11, 2024",
        "flag": usa,
        "location": "Louisville, Kentucky"
    },
    {
        "id": '2025_EUIC/masters',
        "name": "EUIC 2025",
        "eventType": "internationals",
        "eventLogo": internats25,
        "date": "Feb 21, 2025",
        "flag": uk,
        "location": "London, United Kingdom"
    },
    {
        "id": '2025_NAIC/masters',
        "name": "NAIC 2025",
        "eventType": "internationals",
        "eventLogo": internats25,
        "date": "Jun 13, 2025",
        "flag": usa,
        "location": "New Orleans, Louisiana",
        "registrationTime": "",
        "registrationLink": ""
    },
    {
        "id": "2025_WORLDS",
        "name": "World Championships 2025",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 15, 2025",
        "flag": usa,
        "location": "Anaheim, California",
    },
    {
        "id": "2025_TOKYO_CL",
        "name": "Tokyo Champions League",
        "eventType": "championsLeague",
        "eventLogo": championsLeague,
        "date": "Sep 22, 2024",
        "flag": japan,
        "location": "Tokyo, Japan",
        "registrationTime": "2024-08-16T19:00:00+03:00",
        "registrationLink": "https://www.pokemon-card.com/info/004574.html"
    },
    {
        "id": "2025_DURBAN",
        "name": "Durban Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 24, 2025",
        "flag": southAfrica
    },
    {
        "id": "2025_JOHANNESBURG",
        "name": "Johannesburg Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Apr 26, 2025",
        "flag": southAfrica
    },
    {
        "id": '2024_BOLOGNA',
        "name": "Bologna Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Jun 1, 2024",
        "flag": italy,
        "location": "Bologna, Italy"
    },
    {
        "id": "2025_SAN_ANTONIO",
        "name": "San Antonio Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Jan 24, 2025",
        "flag": usa,
        "location": "Texas, USA"
    },
    {
        "id": '2024_CAPE_TOWN',
        "name": "Cape Town Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Jun 1, 2024",
        "flag": southAfrica,
        "location": "Cape Town, South Africa"
    },
    {
        "id": "2025_CAROLINA",
        "name": "Puerto Rico Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Feb 15, 2025",
        "flag": puertoRico,
        "location": "Carolina, Puerto Rico"
    },
    {
        "id": "2024_INDONESIA_CHAMPIONSHIPS",
        "name": "Indonesia Championships",
        "eventType": "asiachampionship",
        "eventLogo": indonesiaChampionships,
        "date": "Jun 1, 2024",
        "flag": indonesia,
        "location": "Jakarta, Indonesia"
    },
    {
        "id": "2024_JAPAN_CHAMPIONSHIPS",
        "name": "Japan Championships",
        "eventType": "asiachampionship",
        "eventLogo": japanChampionships,
        "date": "Jun 1, 2024",
        "flag": japan,
        "location": "Yokohama, Japan",
    },
    {
        "id": "2024_LOS_ANGELES",
        "name": "Los Angeles Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 25, 2024",
        "flag": usa,
        "location": "Los Angeles, California",
    },
    {
        "id": "2024_MEXICO_CITY",
        "name": "Mexico City Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 25, 2024",
        "flag": mexico,
        "location": "Mexico City, Mexico",
    },
    {
        "id": "2024_LIMA",
        "name": "Lima Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 25, 2024",
        "flag": peru,
        "location": "Lima, Peru",
    },
    {
        "id": "2024_JOHANNESBURG",
        "name": "Johannesburg Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 25 , 2024",
        "flag": southAfrica,
        "location": "Johannesburg, South Africa",
    },
    {
        "id": "2024_PHILIPPINES_CHAMPIONSHIPS",
        "name": "Philippines Championships",
        "eventType": "asiachampionship",
        "eventLogo": philippenesChampionships,
        "date": "May 25, 2024",
        "flag": philippines,
        "location": "Taguig, Philippines",
    },
    // {
    //     "id": "2025_PH_PBL1",
    //     "name": "Philippines Premier League 1",
    //     "eventType": "premierBallLeague",
    //     "eventLogo": premierBallLeague,
    //     "date": "Oct 26, 2024",
    //     "flag": philippines,
    //     "location": "Pasay City, Philippines",
    //     "registrationTime": "2024-08-16T19:00:00+03:00",
    //     "registrationLink": "https://asia.pokemon-card.com/ph/archives/6159/",
    //     "results": false
    // },
    {
        "id": "2024_SANTIAGO",
        "name": "Santiago Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 18, 2024",
        "flag": chile,
        "location": "Santiago, Chile",
    },
    {
        "id": "2024_SINGAPORE_CHAMPIONSHIPS",
        "name": "Singapore Championships",
        "eventType": "asiachampionship",
        "eventLogo": singaporeChampionships,
        "date": "May 18, 2024",
        "flag": singapore,
        "location": "Singapore",
    },
    {
        "id": "2024_BOGOTA",
        "name": "Bogotá Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 11, 2024",
        "flag": colombia,
        "location": "Bogotá, Colombia",
    },
    {
        "id": "2024_STOCKHOLM",
        "name": "Stockholm Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 11, 2024",
        "flag": sweden,
        "location": "Stockholm, Sweden"
    },
    {
        "id": "2024_THAILAND_CHAMPIONSHIPS",
        "name": "Thailand Championships",
        "eventType": "asiaChampionship",
        "eventLogo": thailandChampionships,
        "date": "May 11, 2024",
        "flag": thailand,
        "location": "Thailand",
    },
    {
        "id": "2024_CAROLINA",
        "name": "Puerto Rico Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 11, 2024",
        "flag": puertoRico,
        "location": "Carolina, Puerto Rico",
    },
    {
        "id": "2024_KOREA_FINAL",
        "name": "Korean League Final Season",
        "eventType": "asiaChampionship",
        "eventLogo": koreaLeague,
        "date": "May 5, 2024",
        "flag": southKorea,
        "location": "South Korea",
    },
    // {
    //     "id": "2025_KL1",
    //     "name": "Korean League Season 1",
    //     "eventType": "asiaChampionship",
    //     "eventLogo": koreaLeague,
    //     "date": "Nov 2, 2024",
    //     "flag": southKorea,
    //     "location": "Busan, South Korea",
    //     "registrationTime": "2024-08-16T19:00:00+03:00",
    //     "registrationLink": "https://pokemonkorea.co.kr/koreanleague_2025",
    //     "results": false
    // },
    {
        "id": "2024_BUENOS_AIRES",
        "name": "Buenos Aires Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 4, 2024",
        "flag": argentina,
        "location": "Buenos Aires, Argentina",
    },
    {
        "id": "2023_WORLDS",
        "name": "World Championships 2023",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 11, 2023",
        "flag": japan,
        "location": "Yokohama, Japan"
    },
    {
        "id": "2022_WORLDS",
        "name": "World Championships 2022",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 18, 2022",
        "flag": uk,
        "location": "London, United Kingdom"
    },
    {
        "id": "2019_WORLDS",
        "name": "World Championships 2019",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 16, 2019",
        "flag": usa,
        "location": "Washington DC, USA",
    },
    {
        "id": "2018_WORLDS",
        "name": "World Championships 2018",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 24, 2018",
        "flag": usa,
        "location": "Nashville, Tennessee",
    },
    {
        "id": "2017_WORLDS",
        "name": "World Championships 2017",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 18, 2017",
        "flag": usa,
        "location": "Anaheim, California"
    },
    {
        "id": "2017_NAIC",
        "name": "NAIC 2017",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Jun 30, 2017",
        "flag": usa,
        "location": "Indianapolis, Indiana",
    },
    {
        "id": "2017_LAIC",
        "name": "LAIC 2017",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Apr 21, 2017",
        "flag": brazil,
        "location": "São Paulo, Brazil",
    },
    {
        "id": "2017_EUIC",
        "name": "EUIC 2017",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Dec 9, 2016",
        "flag": uk,
        "location": "London, United Kingdom",
    },
    {
        "id": "2017_OCIC",
        "name": "OCIC 2017",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Mar 10, 2017",
        "flag": australia,
        "location": "Melbourne, Australia",
    },
    {
        "id": "2016_WORLDS",
        "name": "World Championships 2016",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 19, 2016",
        "flag": usa,
        "location": "San Francisco, California",
    },
    {
        "id": "2015_WORLDS",
        "name": "World Championships 2015",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 21, 2015",
        "flag": usa,
        "location": "Boston, Massachusetts",
    },
    {
        "id": "2014_WORLDS",
        "name": "World Championships 2014",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 15, 2014",
        "flag": usa,
        "location": "Washington DC, USA",
    },
    {
        "id": "2013_WORLDS",
        "name": "World Championships 2013",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 9, 2013",
        "flag": canada,
        "location": "Vancouver, British Columbia",
    },
    {
        "id": "2012_WORLDS",
        "name": "World Championships 2012",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 13, 2012",
        "flag": usa,
        "location": "Waikōloa Village, Hawaii",
    },
    {
        "id": "2011_WORLDS",
        "name": "World Championships 2011",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 12, 2011",
        "flag": usa,
        "location": "San Diego, California",
    },
    {
        "id": "2010_WORLDS",
        "name": "World Championships 2010",
        "eventType": "worlds",
        "eventLogo": worldsOten,
        "date": "Aug 13, 2010",
        "flag": usa,
        "location": "Waikōloa Village, Hawaii",
    },
    {
        "id": "2009_WORLDS",
        "name": "World Championships 2009",
        "eventType": "worlds",
        "eventLogo": worldsOnine,
        "date": "Aug 13, 2009",
        "flag": usa,
        "location": "San Diego, California",
    },
    {
        "id": "2008_WORLDS",
        "name": "World Championships 2008",
        "eventType": "worlds",
        "eventLogo": worldsOeight,
        "date": "Aug 15, 2008",
        "flag": usa,
        "location": "Orlando, Florida",
    },
    {
        "id": "2007_WORLDS",
        "name": "World Championships 2007",
        "eventType": "worlds",
        "eventLogo": worldsOSeven,
        "date": "Aug 10, 2007",
        "flag": usa,
        "location": "Waikōloa Village, Hawaii",
    },
    {
        "id": "2006_WORLDS",
        "name": "World Championships 2006",
        "eventType": "worlds",
        "eventLogo": worldsOsix,
        "date": "Aug 18, 2006",
        "flag": usa,
        "location": "Anaheim, California",
    },
    {
        "id": "2005_WORLDS",
        "name": "World Championships 2005",
        "eventType": "worlds",
        "eventLogo": worldsOfive,
        "date": "Aug 19, 2005",
        "flag": usa,
        "location": "San Diego, California",
    },
    {
        "id": "2004_WORLDS",
        "name": "World Championships 2004",
        "eventType": "worlds",
        "eventLogo": worldsOfour,
        "date": "Aug 2, 2004",
        "flag": usa,
        "location": "Orlando, Florida",
    },
    {
        "id": "2020_LAIC",
        "name": "LAIC 2020",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Nov 15, 2019",
        "flag": brazil,
        "location": "São Paulo, Brazil",
    },
    {
        "id": "2020_OCIC",
        "name": "OCIC 2020",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Feb 21, 2020",
        "flag": australia,
        "location": "Melbourne, Australia",
    },
    {
        "id": "2002_WORLDS/seniors",
        "name": "World Championships 2002",
        "eventType": "worlds",
        "eventLogo": wotcWorlds,
        "date": "Aug 2, 2002",
        "flag": usa,
        "location": "Seattle, Washington",
    },
    {
        "id": "2019_EUIC",
        "name": "EUIC 2019",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Apr 26, 2019",
        "flag": germany,
        "location": "Berlin, Germany",
    },
    {
        "id": "2019_LAIC",
        "name": "LAIC 2019",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Nov 16, 2018",
        "flag": brazil,
        "location": "São Paulo, Brazil",
    },
    {
        "id": "2019_OCIC",
        "name": "OCIC 2019",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Feb 15, 2019",
        "flag": australia,
        "location": "Melbourne, Australia",
    },
    {
        "id": "2019_NAIC",
        "name": "NAIC 2019",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Jun 21, 2019",
        "flag": usa,
        "location": "Columbus, Ohio",
    },
    {
        "id": "2018_EUIC",
        "name": "EUIC 2018",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Nov 17, 2017",
        "flag": uk,
        "location": "London, United Kingdom",
    },
    {
        "id": "2018_LAIC",
        "name": "LAIC 2018",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Apr 27, 2018",
        "flag": brazil,
        "location": "São Paulo, Brazil",
    },
    {
        "id": "2018_NAIC",
        "name": "NAIC 2018",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Jul 6, 2018",
        "flag": usa,
        "location": "Columbus, Ohio",
    },
    {
        "id": "2018_OCIC",
        "name": "OCIC 2018",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Feb 9, 2018",
        "flag": australia,
        "location": "Sydney, Australia",
    },
    {
        "id": "2014_NATS_US",
        "name": "US Nationals 2014",
        "eventType": "nationals",
        "eventLogo": nationals,
        "date": "Jul 4, 2014",
        "flag": usa,
        "location": "Indianapolis, Indiana",
    },
    {
        "id": "2013_NATS_US",
        "name": "US Nationals 2013",
        "eventType": "nationals",
        "eventLogo": nationals,
        "date": "Jul 5, 2013",
        "flag": usa,
        "location": "Indianapolis, Indiana",
    },
    {
        "id": "2012_NATS_US",
        "name": "US Nationals 2012",
        "eventType": "nationals",
        "eventLogo": nationals,
        "date": "Jun 30, 2012",
        "flag": usa,
        "location": "Indianapolis, Indiana",
    },
    {
        "id": "2011_NATS_US",
        "name": "US Nationals 2011",
        "eventType": "nationals",
        "eventLogo": nationals,
        "date": "Jul 8, 2011",
        "flag": usa,
        "location": "Indianapolis, Indiana",
    },
    {
        "id": "2010_NATS_US",
        "name": "US Nationals 2010",
        "eventType": "nationals",
        "eventLogo": oldNationals,
        "date": "Jun 25, 2010",
        "flag": usa,
        "location": "Indianapolis, Indiana",
    },
    {
        "id": "2009_NATS_US",
        "name": "US Nationals 2009",
        "eventType": "nationals",
        "eventLogo": oldNationals,
        "date": "Jun 27, 2009",
        "flag": usa,
        "location": "Indianapolis, Indiana",
    },
    {
        "id": "2008_NATS_US",
        "name": "US Nationals 2008",
        "eventType": "nationals",
        "eventLogo": oldNationals,
        "date": "Jun 28, 2008",
        "flag": usa,
        "location": "Columbus, Ohio",
    },
    {
        "id": "2007_NATS_US",
        "name": "US Nationals 2007",
        "eventType": "nationals",
        "eventLogo": oldNationals,
        "date": "Jul 7, 2007",
        "flag": usa,
        "location": "Columbus, Ohio",
    },
    {
        "id": "2006_NATS_US",
        "name": "US Nationals 2006",
        "eventType": "nationals",
        "eventLogo": oldNationals,
        "date": "Jul 1, 2006",
        "flag": usa,
        "location": "Columbus, Ohio",
    },
    {
        "id": "2005_NATS_US",
        "name": "US Nationals 2005",
        "eventType": "nationals",
        "eventLogo": oldNationals,
        "date": "Jul 2, 2005",
        "flag": usa,
        "location": "Columbus, Ohio",
    },
    {
        "id": "2004_NATS_US",
        "name": "US Nationals 2004",
        "eventType": "nationals",
        "eventLogo": oFourNationals,
        "date": "Jun 26, 2004",
        "flag": usa,
        "location": "Columbus, Ohio",
    },
    {
        "id": "2002_EU_SC",
        "name": "Europe Stadium Challenge",
        "eventType": "stadiumChallenge",
        "eventLogo": stadiumChallenge,
        "date": "Jun 2002",
        "flag": netherlands,
        "location": "Netherlands",
        "results": false
    },
    {
        "id": "2002_WCSC/seniors",
        "name": "West Coast Stadium Challenge",
        "eventType": "stadiumChallenge",
        "eventLogo": stadiumChallenge,
        "date": "Jun 8, 2002",
        "flag": usa,
        "location": "San Diego, California",
    },
    {
        "id": "2002_CSC",
        "name": "Central Stadium Challenge",
        "eventType": "stadiumChallenge",
        "eventLogo": stadiumChallenge,
        "date": "Apr 20, 2002",
        "flag": usa,
        "location": "Rosemont, Illinois",
    },
    {
        "id": "2002_ECSC/seniors",
        "name": "East Coast Stadium Challenge",
        "eventType": "stadiumChallenge",
        "eventLogo": stadiumChallenge,
        "date": "Mar 16, 2002",
        "flag": usa,
        "location": "Secaucus, New Jersey",
    },
    {
        "id": "2001_CA_STS_DAY2",
        "name": "California Super Trainer Showdown Day 2",
        "eventType": "superTrainerShowdown",
        "eventLogo": superTrainerShowdown,
        "date": "Dec 2, 2001",
        "flag": usa,
        "location": "San Diego, California",
    },
    {
        "id": "2001_CA_STS_DAY1",
        "name": "California Super Trainer Showdown Day 1",
        "eventType": "superTrainerShowdown",
        "eventLogo": superTrainerShowdown,
        "date": "Dec 1, 2001",
        "flag": usa,
        "location": "San Diego, California",
    },
    {
        "id": "2001_STS_QUALIFIER_SE",
        "name": "Sweden Super Trainer Showdown Qualifier",
        "eventType": "superTrainerShowdown",
        "eventLogo": superTrainerShowdown,
        "date": "Jun 30, 2001",
        "flag": sweden,
        "location": "Liseberg, Sweden"
    },
    {
        "id": "2001_NJ_STS",
        "name": "New Jersey Super Trainer Showdown Day 2",
        "eventType": "superTrainerShowdown",
        "eventLogo": superTrainerShowdown,
        "date": "Jun 24, 2001",
        "flag": usa,
        "location": "Secaucus, New Jersey",
    },
    {
        "id": "2001_NJ_STS_DAY1",
        "name": "New Jersey Super Trainer Showdown Day 1",
        "eventType": "superTrainerShowdown",
        "eventLogo": superTrainerShowdown,
        "date": "Jun 23, 2001",
        "flag": usa,
        "location": "Secaucus, New Jersey",
    },
    {
        "id": "2000_NJ_STS",
        "name": "New Jersey Super Trainer Showdown",
        "eventType": "superTrainerShowdown",
        "eventLogo": superTrainerShowdown,
        "date": "Nov 8, 2000",
        "flag": usa,
        "location": "Secaucus, New Jersey",
    },
    {
        "id": "2000_CA_STS",
        "name": "California Super Trainer Showdown",
        "eventType": "superTrainerShowdown",
        "eventLogo": superTrainerShowdown,
        "date": "Jul 22, 2000",
        "flag": usa,
        "location": "Long Beach, California",
    },
    {
        "id": "2000_MEGA_TROPICAL_BATTLE/seniors",
        "name": "Tropical Mega Battle 2000",
        "eventType": "megaTropicalBattle",
        "eventLogo": megaTropicalBattle,
        "date": "Aug 26, 2000",
        "flag": usa,
        "location": "Honolulu, Hawaii",
    },
    {
        "id": "2004_EU_SC",
        "name": "Europe Stadium Challenge",
        "eventType": "stadiumChallenge",
        "eventLogo": fourStadiumChallenge,
        "date": "Jun 2004",
        "flag": germany,
        "location": "Germany",
        "results": false
    },
    {
        "id": "2004_S_SC",
        "name": "South Stadium Challenge",
        "eventType": "stadiumChallenge",
        "eventLogo": fourStadiumChallenge,
        "date": "Jul 10, 2004",
        "flag": usa,
        "location": "Arlington, Texas",
    },
    {
        "id": "2004_EC_SC",
        "name": "East Coast Stadium Challenge",
        "eventType": "stadiumChallenge",
        "eventLogo": fourStadiumChallenge,
        "date": "Jul 17, 2004",
        "flag": usa,
        "location": "Rockville, Maryland",
    },
    {
        "id": "2004_WC_SC",
        "name": "West Coast Stadium Challenge",
        "eventType": "stadiumChallenge",
        "eventLogo": fourStadiumChallenge,
        "date": "Jul 17, 2004",
        "flag": usa,
        "location": "Berkeley, California",
    },
    {
        "id": "2016_NATS_US",
        "name": "US Nationals 2016",
        "eventType": "nationals",
        "eventLogo": nationals,
        "date": "Jul 1, 2016",
        "flag": usa,
        "location": "Columbus, Ohio",
    },
    {
        "id": "2016_NATS_AUSTRALIA",
        "name": "Australia Nationals 2016",
        "eventType": "nationals",
        "eventLogo": nationals,
        "date": "Jul 2, 2016",
        "flag": australia,
        "location": "Australia",
    },
    {
        "id": "2016_NATS_AUSTRIA",
        "name": "Austria Nationals 2016",
        "eventType": "nationals",
        "eventLogo": nationals,
        "date": "Jul 26, 2016",
        "flag": austria,
    },
    {
    "id": "2016_NATS_FRANCE",
    "name": "France Nationals 2016",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "May 14, 2016",
    "flag": france,
    },
    {
    "id": "2016_NATS_GERMANY",
    "name": "Germany Nationals 2016",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "May 21 , 2016",
    "flag": germany,
    },
    {
    "id": "2016_NATS_ITALY",
    "name": "Italy Nationals 2016",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "June 11, 2016",
    "flag": italy,
    },
    {
    "id": "2016_NATS_NETHERLANDS",
    "name": "Netherlands Nationals 2016",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "Jun 18, 2016",
    "flag": netherlands,
    },
    {
    "id": "2016_NATS_UK",
    "name": "UK Nationals 2016",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "May 14, 2016",
    "flag": uk,
    },
    {
    "id": "2016_NATS_CANADA",
    "name": "Canada Nationals 2016",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "Jun 24, 2016",
    "flag": canada,
    },
    {
    "id": "2016_NATS_DENMARK",
    "name": "Denmark Nationals 2016",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "Jun 4 , 2016",
    "flag": denmark,
    },
    {
    "id": "2015_NATS_AUSTRALIA",
    "name": "Australia Nationals 2015",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "Jul 6, 2015",
    "flag": australia,
    },
    {
    "id": "2015_NATS_GERMANY",
    "name": "Germany Nationals 2015",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "May 16, 2015",
    "flag": germany,
    },
    {
    "id": "2015_NATS_FRANCE",
    "name": "France Nationals 2015",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "May 23, 2015",
    "flag": france,
    },
    {
    "id": "2015_NATS_AUSTRIA",
    "name": "Austria Nationals 2015",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "May 17, 2015",
    "flag": austria,
    },
    {
    "id": "2015_NATS_BELGIUM",
    "name": "Belgium Nationals 2015",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "May 30, 2015",
    "flag": belgium,
    },
    {
    "id": "2016_NATS_BELGIUM",
    "name": "Belgium Nationals 2016",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "May 14, 2016",
    "flag": belgium,
    },
    {
    "id": "2015_NATS_CANADA",
    "name": "Canada Nationals 2015",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "Jun 27, 2015",
    "flag": canada,
    },
    {
    "id": "2015_NATS_ITALY",
    "name": "Italy Nationals 2015",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "Jun 13, 2015",
    "flag": italy,
    },
    {
        "id": "2015_NATS_US",
        "name": "US Nationals 2015",
        "eventType": "nationals",
        "eventLogo": nationals,
        "date": "Jul 3, 2015",
        "flag": usa,
        "location": "Indianapolis, Indiana",
    },
    {
        "id": "2022_EUIC",
        "name": "EUIC 2022",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Apr 22, 2022",
        "flag": germany,
        "location": "Frankfurt, Germany",
    },
    {
        "id": "2022_NAIC",
        "name": "NAIC 2022",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Jun 24, 2022",
        "flag": usa,
        "location": "Columbus, Ohio",
    },
    {
        "id": "2023_NAIC",
        "name": "NAIC 2023",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Jun 30, 2023",
        "flag": usa,
        "location": "Columbus, Ohio",
    },
    {
        "id": "2023_EUIC",
        "name": "EUIC 2023",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Apr 14, 2023",
        "flag": uk,
        "location": "London, United Kingdom",
    },
    {
        "id": "2023_OCIC",
        "name": "OCIC 2023",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Feb 17, 2023",
        "flag": australia,
        "location": "Melbourne, Australia",
    },
    {
        "id": "2023_LAIC",
        "name": "LAIC 2023",
        "eventType": "internationals",
        "eventLogo": ogInternats,
        "date": "Nov 25, 2022",
        "flag": brazil,
        "location": "São Paulo, Brazil",
    },
    {
        "id": "2024_INDY",
        "name": "Indianapolis Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 3, 2024",
        "flag": usa,
        "location": "Indianapolis, Indiana",
    },
    {
        "id": "2024_INDY_2006_RETRO/all",
        "name": "Indianapolis Regionals 2006 Retro Event",
        "eventType": "retro",
        "eventLogo": retro,
        "date": "May 3, 2024",
        "flag": usa,
        "location": "Indianapolis, Indiana",
    },
    {
        "id": "2024_BREWCITY_1999_RETRO/all",
        "name": "Brew City BS-FO Retro Event",
        "eventType": "retro",
        "eventLogo": retro,
        "date": "Aug 10, 2024",
        "flag": usa,
        "location": "Milwaukee, Wisconsin",
    },
    {
        "id": "2024_SAPPORO-CL",
        "name": "Sapporo Champions League",
        "eventType": "championsLeague",
        "eventLogo": championsLeague,
        "date": "May 3, 2024",
        "flag": japan,
        "location": "Sapporo, Japan",
    },
    {
        "id": "2026_WORLDS",
        "name": "World Championships 2026",
        "eventType": "worlds",
        "eventLogo": worlds,
        "date": "Aug 28, 2026",
        "flag": usa,
        "location": "San Francisco, California",
        "eventSite": "https://worlds.pokemon.com/en-us"
    },
    {
        "id": "2025_VANCOUVER",
        "name": "Vancouver Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Mar 7, 2025",
        "flag": canada,
        "location": "Vancouver, Canada"
    },
    {
        "id": "2025_MILWAUKEE",
        "name": "Milwaukee Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 2, 2025",
        "flag": usa,
        "location": "Milwaukee, Wisconsin"
    },
    {
        "id": "2025_BIRMINGHAM",
        "name": "Birmingham Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Jan 18, 2025",
        "flag": uk,
        "location": "Birmingham, UK",
        "registrationTime": "2024-10-16T19:00:00-04:00",
        "registrationLink": "https://rk9.gg/events/pokemon"
    },
    {
        "id": "2025_STOCKHOLM",
        "name": "Stockholm Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Mar 22 , 2025",
        "flag": sweden,
        "location": "Stockholm, Sweden"
    },
    {
        "id": "2025_SEVILLE",
        "name": "Seville Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Apr 26, 2025",
        "flag": spain,
        "location": "Seville, Spain"
    },
    {
        "id": "2025_UTRECHT",
        "name": "Utrecht Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 17, 2025",
        "flag": netherlands,
        "location": "Utrecht, Netherlands"
    },
    {
        "id": "2025_BOLOGNA",
        "name": "Bologna Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 31, 2025",
        "flag": italy,
        "location": "Bologna, Italy"
    },
    {
        "id": "2025_PORTLAND",
        "name": "Portland Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 24, 2025",
        "flag": usa,
        "location": "Portland, Oregon",
    },
    {
        "id": "2025_RIO",
        "name": "Rio Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Jan 18, 2025",
        "flag": brazil,
        "location": "Rio de Janeiro, Brazil"
    },
    {
        "id": "2025_MERIDA",
        "name": "Merida Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Feb 8, 2025",
        "flag": mexico,
        "location": "Merida, Yucatán, México"
    },
    {
        "id": "2025_FORTALEZA",
        "name": "Fortaleza Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Mar 8, 2025",
        "flag": brazil,
        "location": "Fortaleza, Brazil"
    },
    {
        "id": "2025_MONTERREY",
        "name": "Monterrey Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Apr 19, 2025",
        "flag": mexico,
        "location": "Monterrey, México"
    },
    {
        "id": "2025_SANTIAGO",
        "name": "Santiago Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 17, 2025",
        "flag": chile,
        "location": "Santiago, Chile"
    },
    {
        "id": "2025_MELBOURNE",
        "name": "Melbourne Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 17, 2025",
        "flag": australia,
        "location": "Melbourne, Australia",
    },
    {
        "id": "2025_PERTH",
        "name": "Perth Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Dec 7, 2024",
        "flag": australia,
        "location": "Perth, Australia"
    },
    {
        "id": "2025_BRISBANE",
        "name": "Brisbane Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Mar 29, 2025",
        "flag": australia,
        "location": "Brisbane, Australia"
    },
    // {
    //     "id": "2025_TH_PBL1",
    //     "name": "Thailand Premier League 1",
    //     "eventType": "premierBallLeague",
    //     "eventLogo": premierBallLeague,
    //     "date": "Oct 19, 2024",
    //     "flag": thailand,
    //     "location": "Nonthaburi, Thailand",
    //     "registrationTime": "0",
    //     "registrationLink": "https://asia.pokemon-card.com/th/archives/4826/",
    //     "results": false
    // },
    // {
    //     "id": "2025_SG_PBL1",
    //     "name": "Singapore Premier League 1",
    //     "eventType": "premierBallLeague",
    //     "eventLogo": premierBallLeague,
    //     "date": "Nov 2, 2024",
    //     "flag": singapore,
    //     "location": "Singapore",
    //     "registrationTime": "0",
    //     "registrationLink": "https://asia.pokemon-card.com/sg/archives/6157/",
    //     "results": false
    // },
    {
        "id": "2026_FRANKFURT",
        "name": "Frankfurt Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Sep 13, 2025",
        "flag": germany,
        "location": "Frankfurt, Germany"
    },
    {
        "id": "2026_MONTERREY",
        "name": "Monterrey Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Sep 13, 2025",
        "flag": mexico,
        "location": "Monterrey, Mexico"
    },
    {
        "id": "2026_PITTSBURGH",
        "name": "Pittsburgh Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Sep 19, 2025",
        "flag": usa,
        "location": "Pittsburgh, Pennsylvania",
    },
    {
        "id": "2026_MILWAUKEE",
        "name": "Milwaukee Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Oct 10, 2025",
        "flag": usa,
        "location": "Milwaukee, Wisconsin"
    },
    {
        "id": "2026_BELO-HORIZONTE",
        "name": "Belo Horizonte Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Oct 11, 2025",
        "flag": brazil,
        "location": "Belo Horizonte, Brazil",
    },
    {
        "id": "2025_ATLANTA",
        "name": "Atlanta Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Apr 12, 2025",
        "flag": usa,
        "location": "Atlanta, Georgia",
    },
    {
        "id": "2026_LILLE",
        "name": "Lille Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Oct 25, 2025",
        "flag": france,
        "location": "Lille, France"
    },
    {
        "id": "2026_GDANSK",
        "name": "Gdańsk Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Nov 1, 2025",
        "flag": poland,
        "location": "Gdańsk, Poland"
    },
    {
        "id": "2026_LAS-VEGAS",
        "name": "Las Vegas Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Nov 14, 2025",
        "flag": usa,
        "location": "Las Vegas, Nevada"
    },
    {
        "id": "2026_BUENOS-AIRES",
        "name": "Buenos Aires Special Championships",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Nov 15, 2025",
        "flag": argentina,
        "location": "Buenos Aires, Argentina"
    },
    {
        "id": "2026_STUTTGART",
        "name": "Stuttgart Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Nov 29, 2025",
        "flag": germany,
        "location": "Stuttgart, Germany"
    },
    {
        "id": "2026_MERIDA",
        "name": "Mérida Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Jan 24, 2026",
        "flag": mexico,
        "location": "Mérida, Mexico",
    },
    {
        "id": "2026_BIRMINGHAM",
        "name": "Birmingham Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Jan 24, 2026",
        "flag": uk,
        "location": "Birmingham, UK",
    },
    {
        "id": "2026_AUCKLAND",
        "name": "Auckland Special Championships",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Jan 24, 2026",
        "flag": newZealand,
        "location": "Auckland, New Zealand"
    },
    {
        "id": "2026_SYDNEY",
        "name": "Sydney Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Feb 7, 2026",
        "flag": australia,
        "location": "Sydney, Australia",
    },
    {
        "id": "2026_SAN-JUAN",
        "name": "San Juan Special Championships",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Mar 7, 2026",
        "flag": puertoRico,
        "location": "San Juan, Puerto Rico",
    },
    {
        "id": "2026_HOUSTON",
        "name": "Houston Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Mar 20, 2026",
        "flag": usa,
        "location": "Houston, Texas"
    },
    {
        "id": "2026_ORLANDO",
        "name": "Orlando Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Apr 4, 2026",
        "flag": usa,
        "location": "Orlando, Florida"
    },
    {
        "id": "2026_LOS_ANGELES",
        "name": "Los Angeles Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 8, 2026",
        "flag": usa,
        "location": "Los Angeles, California"
    },
    {
        "id": "2026_MELBOURNE",
        "name": "Melbourne Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 23, 2026",
        "flag": australia,
        "location": "Melbourne, Australia"
    },
    {
        "id": "2026_INDIANAPOLIS",
        "name": "Indianapolis Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 29, 2026",
        "flag": usa,
        "location": "Indianapolis, Indiana"
    },
    {
        "id": "2026_SANTIAGO",
        "name": "Santiago Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Feb 7, 2026",
        "flag": chile,
        "location": "Santiago, Chile",
    },
    {
        "id": "2026_EUIC",
        "name": "EUIC 2026",
        "eventType": "internationals",
        "eventLogo": internats25,
        "date": "Feb 13, 2026",
        "flag": uk,
        "location": "London, UK",
    },
    {
        "id": "2026_SEVILLE",
        "name": "Seville Special Championships",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Mar 28, 2026",
        "flag": spain,
        "location": "Seville, Spain"
    },
    {
        "id": "2026_QUERETARO",
        "name": "Querétaro Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Apr 4, 2026",
        "flag": mexico,
        "location": "Querétaro, Mexico"
    },
    {
        "id": "2026_UTRECHT",
        "name": "Utrecht Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 16, 2026",
        "flag": netherlands,
        "location": "Utrecht, Netherlands"
    },
    {
        "id": "2026_LIMA",
        "name": "Lima Special Championships",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 23, 2026",
        "flag": peru,
        "location": "Lima, Peru"
    },
    {
        "id": "2026_NAIC",
        "name": "NAIC 2026",
        "eventType": "internationals",
        "eventLogo": internats25,
        "date": "Jun 12, 2026",
        "flag": usa,
        "location": "New Orleans, Louisiana"
    },
    {
        "id": "2026_PRAGUE",
        "name": "Prague Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Apr 25, 2026",
        "flag": czechia,
        "location": "Prague, Czech Republic"
    },
    {
        "id": "2026_TORONTO",
        "name": "Toronto Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Jan 17, 2026",
        "flag": canada,
        "location": "Toronto, Canada",
    },
    {
        "id": "2026_TURIN",
        "name": "Turin Special Championships",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Jun 6, 2026",
        "flag": italy,
        "location": "Turin, Italy"
    },
    {
        "id": "2026_BRISBANE",
        "name": "Brisbane Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Nov 1, 2025",
        "flag": australia,
        "location": "Brisbane, Australia"
    },
    {
        "id": "2026_CURITIBA",
        "name": "Curitiba Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Mar 14, 2026",
        "flag": brazil,
        "location": "Curitiba, Brazil",
    },
    {
        "id": "2026_SEATTLE",
        "name": "Seattle Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Feb 27, 2026",
        "flag": usa,
        "location": "Seattle, Washington",
    },
    {
        "id": "2026_CAMPINAS",
        "name": "Campinas Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 16, 2026",
        "flag": brazil,
        "location": "Campinas, Brazil"
    },
    // 2027
    {
        "id": "2027_NAIC",
        "name": "NAIC 2027",
        "eventType": "internationals",
        "eventLogo": internats25,
        "date": "Jun 18, 2027",
        "flag": usa,
        "location": "Chicago, Illinois",
        "eventSite": "https://championships.pokemon.com/en-us/about/international-championships",
        "results": false
    },
    {
        "id": "2027_BALTIMORE",
        "name": "Baltimore Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Sep 18, 2026",
        "flag": usa,
        "location": "Baltimore, Maryland",
        "eventSite": "https://www.trainerchampionships.com/event/baltimore-2027/"
    },
    {
        "id": "2027_BRISBANE",
        "name": "Brisbane Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Sep 26, 2026",
        "flag": australia,
        "location": "Brisbane, Australia",
        "eventSite": "https://www.trainerchampionships.com/event/brisbane-2027/"
    },
    {
        "id": "2027_FRANKFURT",
        "name": "Frankfurt Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Sep 26, 2026",
        "flag": germany,
        "location": "Frankfurt, Germany",
        "eventSite": "https://www.trainerchampionships.com/event/frankfurt-2027/"
    },
    {
        "id": "2027_RECIFE",
        "name": "Recife Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Oct 3, 2026",
        "flag": brazil,
        "location": "Recife, Brazil",
        "eventSite": "https://trainerchampionships.com/event/recife-2027/"
    },
    {
        "id": "2027_LOUISVILLE",
        "name": "Louisville Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Oct 9, 2026",
        "flag": usa,
        "location": "Louisville, Kentucky",
        "eventSite": "https://trainerchampionships.com/event/louisville-2027/"
    },
    {
        "id": "2027_NICE",
        "name": "Nice Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Oct 17, 2026",
        "flag": france,
        "location": "Nice, France",
        "eventSite": "https://www.trainerchampionships.com/event/nice-2027/"
    },
    {
        "id": "2027_PUEBLA",
        "name": "Puebla Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Oct 24, 2026",
        "flag": mexico,
        "location": "Puebla, Mexico",
        "eventSite": "https://www.trainerchampionships.com/event/puebla-2027/"
    },
    {
        "id": "2027_GDANSK",
        "name": "Gdańsk Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Oct 31, 2026",
        "flag": poland,
        "location": "Gdańsk, Poland"
    },
    {
        "id": "2027_SEATTLE",
        "name": "Seattle Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Feb 5, 2027",
        "flag": usa,
        "location": "Seattle, Washington",
        "eventSite": "https://www.trainerchampionships.com/event/seattle-2027/",
        "results": false
    },
    {
        "id": "2027_SAN_ANTONIO",
        "name": "San Antonio Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Feb 26, 2027",
        "flag": usa,
        "location": "San Antonio, Texas",
        "eventSite": "https://www.trainerchampionships.com/event/san-antonio-2027/",
        "results": false
    },
    {
        "id": "2027_BUENOS-AIRES",
        "name": "Buenos Aires Special Championships",
        "eventType": "speSeries",
        "eventLogo": championshipSeries27,
        "date": "Nov 14, 2026",
        "flag": argentina,
        "location": "Buenos Aires, Argentina"
    },
    {
        "id": "2027_LAIC",
        "name": "LAIC 2027",
        "eventType": "internationals",
        "eventLogo": internats25,
        "date": "Nov 20, 2026",
        "flag": brazil,
        "location": "São Paulo, Brazil"
    },
    {
        "id": "2027_STUTTGART",
        "name": "Stuttgart Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Nov 28, 2026",
        "flag": germany,
        "location": "Stuttgart, Germany"
    },
    {
        "id": "2027_LAS-VEGAS",
        "name": "Las Vegas Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Dec 4, 2026",
        "flag": usa
    },
    {
        "id": "2027_SYDNEY",
        "name": "Sydney Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Jan 16, 2027",
        "flag": australia,
        "location": "Sydney, Australia",
        "eventSite": "https://www.trainerchampionships.com/event/sydney-2027/",
        "results": false
    },
    {
        "id": "2027_MERIDA",
        "name": "Mérida Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Jan 23, 2027",
        "flag": mexico,
        "location": "Mérida, Mexico",
        "eventSite": "https://www.trainerchampionships.com/event/merida-2027/",
        "results": false
    },
    {
        "id": "2027_BIRMINGHAM",
        "name": "Birmingham Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Jan 30, 2027",
        "flag": uk,
        "location": "Birmingham, United Kingdom",
        "eventSite": "https://www.trainerchampionships.com/event/birmingham-2027/",
        "results": false
    },
    {
        "id": "2027_AUCKLAND",
        "name": "Auckland Special Event",
        "eventType": "speSeries",
        "eventLogo": championshipSeries27,
        "date": "Jan 30, 2027",
        "flag": newZealand,
        "location": "Auckland, New Zealand",
        "eventSite": "https://www.trainerchampionships.com/event/auckland-2027/",
        "results": false
    },
    {
        "id": "2027_EUIC",
        "name": "EUIC 2027",
        "eventType": "internationals",
        "eventLogo": internats25,
        "date": "Feb 19, 2027",
        "flag": uk,
        "location": "London, United Kingdom",
        "eventSite": "https://championships.pokemon.com/en-us/about/international-championships",
        "results": false
    },
    {
        "id": "2027_SANTIAGO",
        "name": "Santiago Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Feb 27, 2027",
        "flag": chile,
        "location": "Santiago, Chile",
        "eventSite": "https://www.trainerchampionships.com/event/santiago-2027/",
        "results": false
    },
    {
        "id": "2027_RIO-DE-JANEIRO",
        "name": "Rio de Janeiro Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Mar 6, 2027",
        "flag": brazil,
        "location": "Rio de Janeiro, Brazil",
        "eventSite": "https://www.trainerchampionships.com/event/rio-de-janeiro-2027/",
        "results": false
    },
    {
        "id": "2027_MONTERREY",
        "name": "Monterrey Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Apr 10, 2027",
        "flag": mexico,
        "location": "Monterrey, Mexico",
        "eventSite": "https://www.trainerchampionships.com/event/monterrey-2027/",
        "results": false
    },
    {
        "id": "2027_LISBON",
        "name": "Lisbon Special Event",
        "eventType": "speSeries",
        "eventLogo": championshipSeries27,
        "date": "Apr 10, 2027",
        "flag": portugal,
        "location": "Lisbon, Portugal",
        "eventSite": "https://www.trainerchampionships.com/event/lisbon-2027/",
        "results": false
    },
    {
        "id": "2027_MILWAUKEE",
        "name": "Milwaukee Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Apr 16, 2027",
        "flag": usa,
        "location": "Milwaukee, Wisonsin",
        "eventSite": "https://www.trainerchampionships.com/event/milwaukee-2027/",
        "results": false
    },
    {
        "id": "2027_LIMA",
        "name": "Lima Special Event",
        "eventType": "speSeries",
        "eventLogo": championshipSeries27,
        "date": "Apr 24, 2027",
        "flag": peru,
        "location": "Lima, Peru",
        "eventSite": "https://www.trainerchampionships.com/event/lima-2027/",
        "results": false
    },
    {
        "id": "2027_PRAGUE",
        "name": "Prague Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 8, 2027",
        "flag": czechia,
        "location": "Prague, Czechia",
        "eventSite": "https://www.trainerchampionships.com/event/prague-2027/",
        "results": false
    },
    {
        "id": "2027_PORTO-ALEGRE",
        "name": "Porto Alegre Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 8, 2027",
        "flag": brazil,
        "location": "Porto Alegre, Brazil",
        "eventSite": "https://www.trainerchampionships.com/event/porto-alegre-2027/",
        "results": false
    },
    {
        "id": "2027_UTRECHT",
        "name": "Utrecht Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 22, 2027",
        "flag": netherlands,
        "location": "Utrecht, Netherlands",
        "eventSite": "https://www.trainerchampionships.com/event/utrecht-2027/",
        "results": false
    },
    {
        "id": "2027_SAN-DIEGO",
        "name": "San Diego Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 28, 2027",
        "flag": usa,
        "location": "San Diego, California",
        "eventSite": "https://www.trainerchampionships.com/event/san-diego-2027/",
        "results": false
    },
    {
        "id": "2027_MELBOURNE",
        "name": "Melbourne Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "May 29, 2027",
        "flag": australia,
        "location": "Melbourne, Australia",
        "eventSite": "https://www.trainerchampionships.com/event/melbourne-2027/",
        "results": false
    },
    {
        "id": "2027_BOLOGNA",
        "name": "Bologna Special Event",
        "eventType": "speSeries",
        "eventLogo": championshipSeries27,
        "date": "June 5, 2027",
        "flag": italy,
        "location": "Bologna, Italy",
        "eventSite": "https://www.trainerchampionships.com/event/bologna-2027/",
        "results": false
    },
    {
        "id": "2027_ATLANTA",
        "name": "Atlanta Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Jan 15, 2027",
        "flag": usa,
        "location": "Atlanta, Georgia",
        "eventSite": "https://www.trainerchampionships.com/event/atlanta-2027/",
        "results": false
    },
    {
        "id": "2027_TORONTO",
        "name": "Toronto Regionals",
        "eventType": "regionals",
        "eventLogo": regional25,
        "date": "Apr 2, 2027",
        "flag": canada,
        "location": "Toronto, Canada",
        "eventSite": "https://www.trainerchampionships.com/event/toronto-2027/",
        "results": false
    },
    {
        "id": "2023_PUERTO_RICO",
        "name": "Puerto Rico Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Jun 24, 2023",
        "flag": puertoRico,
        "location": "Puerto Rico"
    },
    {
        "id": "2023_CAPE_TOWN",
        "name": "Cape Town Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Jun 17, 2023",
        "flag": southAfrica,
        "location": "Cape Town, South Africa"
    },
    {
        "id": "2023_JOHANNESBURG",
        "name": "Johannesburg Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Jun 10, 2023",
        "flag": southAfrica,
        "location": "Johannesburg, South Africa"
    },
    {
        "id": "2023_FRESNO",
        "name": "Fresno Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jun 9, 2023",
        "flag": usa,
        "location": "Fresno, California"
    },
    {
        "id": "2023_SANTIAGO",
        "name": "Santiago Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jun 3, 2023",
        "flag": chile,
        "location": "Santiago, Chile"
    },
    {
        "id": "2023_MILWAUKEE",
        "name": "Milwaukee Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jun 2, 2023",
        "flag": usa,
        "location": "Milwaukee, Wisconsin"
    },
    {
        "id": "2023_TURIN",
        "name": "Turin Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Jun 3, 2023",
        "flag": italy,
        "location": "Turin, Italy"
    },
    {
        "id": "2023_LIMA",
        "name": "Lima Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 27, 2023",
        "flag": peru,
        "location": "Lima, Peru"
    },
    {
        "id": "2023_BUENOS_AIRES",
        "name": "Buenos Aires Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 20, 2023",
        "flag": argentina,
        "location": "Buenos Aires, Argentina"
    },
    {
        "id": "2023_MALMO",
        "name": "Malmö Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 20, 2023",
        "flag": sweden,
        "location": "Malmö, Sweden"
    },
    {
        "id": "2023_HARTFORD",
        "name": "Hartford Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 19, 2023",
        "flag": usa,
        "location": "Hartford, Connecticut"
    },
    {
        "id": "2023_BOGOTA",
        "name": "Bogotá Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 14, 2023",
        "flag": colombia,
        "location": "Bogotá, Colombia"
    },
    {
        "id": "2023_SAO_PAULO",
        "name": "São Paulo Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 6, 2023",
        "flag": brazil,
        "location": "São Paulo, Brazil"
    },
    {
        "id": "2023_PORTLAND",
        "name": "Portland Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 5, 2023",
        "flag": usa,
        "location": "Portland, Oregon"
    },
    {
        "id": "2023_SYDNEY",
        "name": "Sydney Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Apr 1, 2023",
        "flag": australia,
        "location": "Sydney, Australia"
    },
    {
        "id": "2023_FORT_WAYNE",
        "name": "Fort Wayne Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 31, 2023",
        "flag": usa,
        "location": "Fort Wayne, Indiana"
    },
    {
        "id": "2023_CHARLOTTE",
        "name": "Charlotte Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 23, 2023",
        "flag": usa,
        "location": "Charlotte, North Carolina"
    },
    {
        "id": "2023_UTRECHT",
        "name": "Utrecht Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Mar 18, 2023",
        "flag": netherlands,
        "location": "Utrecht, Netherlands"
    },
    {
        "id": "2023_NATAL",
        "name": "Natal Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 11, 2023",
        "flag": brazil,
        "location": "Natal, Brazil"
    },
    {
        "id": "2023_VANCOUVER",
        "name": "Vancouver Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 10, 2023",
        "flag": canada,
        "location": "Vancouver, Canada"
    },
    {
        "id": "2023_PERTH",
        "name": "Perth Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 4, 2023",
        "flag": australia,
        "location": "Perth, Australia"
    },
    {
        "id": "2023_BOCHUM",
        "name": "Bochum Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Feb 25, 2023",
        "flag": germany,
        "location": "Bochum, Germany"
    },
    {
        "id": "2023_KNOXVILLE",
        "name": "Knoxville Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Feb 24, 2023",
        "flag": usa,
        "location": "Knoxville, Tennessee"
    },
    {
        "id": "2023_ORLANDO",
        "name": "Orlando Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Feb 3, 2023",
        "flag": usa,
        "location": "Orlando, Florida"
    },
    {
        "id": "2023_LIVERPOOL",
        "name": "Liverpool Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jan 21, 2023",
        "flag": uk,
        "location": "Liverpool, United Kingdom"
    },
    {
        "id": "2023_SAN_DIEGO",
        "name": "San Diego Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jan 6, 2023",
        "flag": usa,
        "location": "San Diego, California"
    },
    {
        "id": "2023_ARLINGTON",
        "name": "Arlington Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Dec 16, 2022",
        "flag": usa,
        "location": "Arlington, Texas"
    },
    {
        "id": "2023_TORONTO",
        "name": "Toronto Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Dec 2, 2022",
        "flag": canada,
        "location": "Toronto, Canada"
    },
    {
        "id": "2023_STUTTGART",
        "name": "Stuttgart Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Dec 3, 2022",
        "flag": germany,
        "location": "Stuttgart, Germany"
    },
    {
        "id": "2023_BRISBANE",
        "name": "Brisbane Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Dec 3, 2022",
        "flag": australia,
        "location": "Brisbane, Australia"
    },
    {
        "id": "2023_WARSAW",
        "name": "Warsaw Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Nov 12, 2022",
        "flag": poland,
        "location": "Warsaw, Poland"
    },
    {
        "id": "2023_LILLE",
        "name": "Lille Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Oct 22, 2022",
        "flag": france,
        "location": "Lille, France"
    },
    {
        "id": "2023_SALT_LAKE_CITY",
        "name": "Salt Lake City Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Oct 14, 2022",
        "flag": usa,
        "location": "Salt Lake City, Utah"
    },
    {
        "id": "2023_PEORIA",
        "name": "Peoria Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Sep 30, 2022",
        "flag": usa,
        "location": "Peoria, Illinois"
    },
    {
        "id": "2023_BILBAO",
        "name": "Bilbao Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Sep 17, 2022",
        "flag": spain,
        "location": "Bilbao, Spain"
    },
    {
        "id": "2023_BALTIMORE",
        "name": "Baltimore Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Sep 16, 2022",
        "flag": usa,
        "location": "Baltimore, Maryland"
    },
    {
        "id": "2023_PORTO_ALEGRE",
        "name": "Porto Alegre Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Sep 17, 2022",
        "flag": brazil,
        "location": "Porto Alegre, Brazil"
    },
    {
        "id": "2022_LONDON_OPEN",
        "name": "London Open",
        "eventType": "worldsOpen",
        "eventLogo": worldsOpen,
        "date": "Aug 20, 2022",
        "flag": uk,
        "location": "London, UK"
    },
    {
        "id": "2022_MILWAUKEE",
        "name": "Milwaukee Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jun 17, 2022",
        "flag": usa
    },
    {
        "id": "2022_MELBOURNE",
        "name": "Melbourne Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jun 11, 2022",
        "flag": australia
    },
    {
        "id": "2022_SANTIAGO",
        "name": "Santiago Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jun 4, 2022",
        "flag": chile
    },
    {
        "id": "2022_MILAN",
        "name": "Milan Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Jun 4, 2022",
        "flag": italy
    },
    {
        "id": "2022_BREMEN",
        "name": "Bremen Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 28, 2022",
        "flag": germany
    },
    {
        "id": "2022_VANCOUVER",
        "name": "Vancouver Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 27, 2022",
        "flag": canada
    },
    {
        "id": "2022_PERTH",
        "name": "Perth Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 21, 2022",
        "flag": australia
    },
    {
        "id": "2022_SECAUCUS",
        "name": "Secaucus Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 20, 2022",
        "flag": usa
    },
    {
        "id": "2022_LILLE",
        "name": "Lille Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 21, 2022",
        "flag": france
    },
    {
        "id": "2022_BILBAO",
        "name": "Bilbao Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 7, 2022",
        "flag": spain
    },
    {
        "id": "2022_INDIANAPOLIS",
        "name": "Indianapolis Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 6, 2022",
        "flag": usa
    },
    {
        "id": "2022_JOINVILLE",
        "name": "Joinville Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 7, 2022",
        "flag": brazil
    },
    {
        "id": "2022_SAO_PAULO",
        "name": "São Paulo Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Apr 2, 2022",
        "flag": brazil
    },
    {
        "id": "2022_LIVERPOOL",
        "name": "Liverpool Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 26, 2022",
        "flag": uk
    },
    {
        "id": "2022_SALT_LAKE_CITY",
        "name": "Salt Lake City Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 18, 2022",
        "flag": usa
    },
    {
        "id": "2022_BRISBANE",
        "name": "Brisbane Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 12, 2022",
        "flag": australia
    },
    {
        "id": "2021_PLAYERS_CUP_IV",
        "name": "Players Cup IV Global Finals",
        "eventType": "ptcgo",
        "eventLogo": ptcgo,
        "date": "Jul 30, 2021",
        "flag": online
    },
    {
        "id": "2021_PLAYERS_CUP_III",
        "name": "Players Cup III Global Finals",
        "eventType": "ptcgo",
        "eventLogo": ptcgo,
        "date": "Apr 23, 2021",
        "flag": online
    },
    {
        "id": "2021_PLAYERS_CUP_II",
        "name": "Players Cup II Global Finals",
        "eventType": "ptcgo",
        "eventLogo": ptcgo,
        "date": "Dec 11, 2020",
        "flag": online
    },
    {
        "id": "2021_PLAYERS_CUP_I",
        "name": "Players Cup I Global Finals",
        "eventType": "ptcgo",
        "eventLogo": ptcgo,
        "date": "Aug 29, 2020",
        "flag": online
    },
    {
        "id": "2020_PLAYERS_CUP_INVITATIONAL",
        "name": "Players Cup Kickoff Invitational",
        "eventType": "ptcgo",
        "eventLogo": ptcgo,
        "date": "Jun 13, 2020",
        "flag": online
    },
    {
        "id": "2020_SANTIAGO",
        "name": "Santiago Special Event 2",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Mar 14, 2020",
        "flag": chile
    },
    {
        "id": "2020_GUATEMALA",
        "name": "Guatemala Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Mar 14, 2020",
        "flag": guatemala
    },
    {
        "id": "2020_PERTH",
        "name": "Perth Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 14, 2020",
        "flag": australia
    },
    {
        "id": "2020_MALMO",
        "name": "Malmö Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 7, 2020",
        "flag": sweden
    },
    {
        "id": "2020_PUERTO_RICO",
        "name": "Puerto Rico Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Feb 29, 2020",
        "flag": puertoRico
    },
    {
        "id": "2020_COLLINSVILLE",
        "name": "Collinsville Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Feb 28, 2020",
        "flag": usa,
    "expanded": true
    },
    {
        "id": "2020_LIMA",
        "name": "Lima Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Feb 15, 2020",
        "flag": peru
    },
    {
        "id": "2020_COSTA_RICA",
        "name": "Costa Rica Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Feb 15, 2020",
        "flag": costaRica
    },
    {
        "id": "2020_GUAIBA",
        "name": "Guaíba Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Feb 15, 2020",
        "flag": brazil
    },
    {
        "id": "2020_BUENOS_AIRES",
        "name": "Buenos Aires Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Feb 8, 2020",
        "flag": argentina
    },
    {
        "id": "2020_SAO_PAULO",
        "name": "São Paulo Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jan 25, 2020",
        "flag": brazil
    },
    {
        "id": "2020_DALLAS",
        "name": "Dallas Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jan 17, 2020",
        "flag": usa,
    "expanded": true
    },
    {
        "id": "2020_BOCHUM",
        "name": "Bochum Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jan 11, 2020",
        "flag": germany
    },
    {
        "id": "2020_KUALA_LUMPUR",
        "name": "Kuala Lumpur Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Dec 21, 2019",
        "flag": malaysia
    },
    {
        "id": "2020_IQUIQUE",
        "name": "Iquique Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Dec 14, 2019",
        "flag": chile
    },
    {
        "id": "2020_SAN_DIEGO",
        "name": "San Diego Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Dec 6, 2019",
        "flag": usa
    },
    {
        "id": "2020_SINGAPORE",
        "name": "Singapore Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Dec 7, 2019",
        "flag": singapore
    },
    {
        "id": "2020_BRISBANE",
        "name": "Brisbane Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Dec 7, 2019",
        "flag": australia
    },
    {
        "id": "2020_DAYTONA_BEACH",
        "name": "Daytona Beach Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Nov 29, 2019",
        "flag": usa
    },
    {
        "id": "2020_PORTLAND",
        "name": "Portland Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Nov 8, 2019",
        "flag": usa,
    "expanded": true
    },
    {
        "id": "2020_PARIS",
        "name": "Paris Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Nov 2, 2019",
        "flag": france
    },
    {
        "id": "2020_RICHMOND",
        "name": "Richmond Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Nov 1, 2019",
        "flag": usa,
    "expanded": true,
    },
    {
        "id": "2020_KNOXVILLE",
        "name": "Knoxville Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Oct 11, 2019",
        "flag": usa
    },
    {
        "id": "2020_SANTIAGO1",
        "name": "Santiago Special Event 1",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Oct 12, 2019",
        "flag": chile
    },
    {
        "id": "2020_COLOGNE",
        "name": "Cologne Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Sep 28, 2019",
        "flag": germany
    },
    {
        "id": "2020_ATLANTIC_CITY",
        "name": "Atlantic City Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Sep 27, 2019",
        "flag": usa
    },
    {
        "id": "2020_CAMPINAS",
        "name": "Campinas Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Sep 28, 2019",
        "flag": brazil
    },
    {
        "id": "2020_SHEFFIELD",
        "name": "Sheffield Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Sep 7, 2019",
        "flag": uk
    },
    {
        "id": "2020_MELBOURNE",
        "name": "Melbourne Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Aug 31, 2019",
        "flag": australia
    },
    {
        "id": "2019_DC_OPEN",
        "name": "DC Open",
        "eventType": "worldsOpen",
        "eventLogo": worldsOpen,
        "date": "Aug 17, 2019",
        "flag": usa
    },
    {
        "id": "2019_CAPE_TOWN",
        "name": "Cape Town Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Jun 15, 2019",
        "flag": southAfrica
    },
    {
        "id": "2019_AUCKLAND",
        "name": "Auckland Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Jun 15, 2019",
        "flag": newZealand
    },
    {
        "id": "2019_JONKOPING",
        "name": "Jonkoping Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jun 15, 2019",
        "flag": sweden
    },
    {
        "id": "2019_ORIGINS_OPEN",
        "name": "Origins Open (Special Event)",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Jun 14, 2019",
        "flag": usa
    },
    {
        "id": "2019_BANGKOK",
        "name": "Bangkok Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Jun 8, 2019",
        "flag": thailand
    },
    {
        "id": "2019_SANTIAGO",
        "name": "Santiago Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Jun 8, 2019",
        "flag": chile
    },
    {
        "id": "2019_MADISON",
        "name": "Madison Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 31, 2019",
        "flag": usa
    },
    {
        "id": "2019_SINGAPORE",
        "name": "Singapore Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 25, 2019",
        "flag": singapore
    },
    {
        "id": "2019_SAO_PAULO",
        "name": "São Paulo Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 18, 2019",
        "flag": brazil
    },
    {
        "id": "2019_SYDNEY",
        "name": "Sydney Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 18, 2019",
        "flag": australia
    },
    {
        "id": "2019_SANTA_CLARA",
        "name": "Santa Clara Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 17, 2019",
        "flag": usa
    },
    {
        "id": "2019_JOHANNESBURG",
        "name": "Johannesburg Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 18, 2019",
        "flag": southAfrica
    },
    {
        "id": "2019_COLOMBIA",
        "name": "Bogotá Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 12, 2019",
        "flag": colombia
    },
    {
        "id": "2019_CANCUN",
        "name": "Cancún Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 12, 2019",
        "flag": mexico
    },
    {
        "id": "2019_PANAMA",
        "name": "Panama Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "May 12, 2019",
        "flag": panama
    },
    {
        "id": "2019_BRISTOL",
        "name": "Bristol Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 11, 2019",
        "flag": uk
    },
    {
        "id": "2019_MALAYSIA",
        "name": "Kuala Lumpur Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 11, 2019",
        "flag": malaysia
    },
    {
        "id": "2019_HARTFORD",
        "name": "Hartford Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "May 3, 2019",
        "flag": usa,
    "expanded": true
    },
    {
        "id": "2019_DAYTONA_BEACH",
        "name": "Daytona Beach Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Apr 19, 2019",
        "flag": usa,
    "expanded": true
    },
    {
        "id": "2019_GUATEMALA",
        "name": "Guatemala Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Apr 13, 2019",
        "flag": guatemala
    },
    {
        "id": "2019_MANILA",
        "name": "Manila Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Apr 13, 2019",
        "flag": philippines
    },
    {
        "id": "2019_PERU2",
        "name": "Peru Special Event #2",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Apr 13, 2019",
        "flag": peru
    },
    {
        "id": "2019_ARGENTINA2",
        "name": "Argentina Special Event #2",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Apr 6, 2019",
        "flag": argentina
    },
    {
        "id": "2019_DENVER",
        "name": "Denver Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Apr 5, 2019",
        "flag": usa
    },
    {
        "id": "2019_JAKARTA",
        "name": "Jakarta Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Mar 30, 2019",
        "flag": indonesia
    },
    {
        "id": "2019_EL_SALVADOR",
        "name": "El Salvador Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Mar 23, 2019",
        "flag": elSalvador
    },
    {
        "id": "2019_BOLZANO",
        "name": "Bolzano Special Event",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Mar 23, 2019",
        "flag": italy
    },
    {
        "id": "2019_FORTALEZA",
        "name": "Fortaleza Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 23, 2019",
        "flag": brazil
    },
    {
        "id": "2019_CHILE3",
        "name": "Chile Special Event #3",
        "eventType": "speSeries",
        "eventLogo": speSeries,
        "date": "Mar 16, 2019",
        "flag": chile
    },
    {
        "id": "2019_PERTH",
        "name": "Perth Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 16, 2019",
        "flag": australia
    },
    {
        "id": "2019_GREENSBORO",
        "name": "Greensboro Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Mar 15, 2019",
        "flag": usa,
    "expanded": true
    },
    {
        "id": "2019_TORONTO",
    "name": "Toronto Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Mar 8, 2019",
    "flag": canada,
    "expanded": true
    },
    {
        "id": "2019_CANNES",
    "name": "Cannes Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Feb 23, 2019",
    "flag": france
    },
    {
        "id": "2019_COLLINSVILLE",
    "name": "Collinsville Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Feb 22, 2019",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2019_PERU",
    "name": "Peru Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Feb 9, 2019",
    "flag": peru
    },
    {
        "id": "2019_COSTA-RICA",
    "name": "Costa Rica Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Feb 9, 2019",
    "flag": costaRica
    },
    {
        "id": "2019_MEXICO",
    "name": "Mexico Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Feb 2, 2019",
    "flag": mexico
    },
    {
        "id": "2019_CAMPINAS",
    "name": "Campinas Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Feb 2, 2019",
    "flag": brazil
    },
    {
        "id": "2019_ARGENTINA",
    "name": "Argentina Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Jan 19, 2019",
    "flag": argentina
    },
    {
        "id": "2019_DALLAS",
    "name": "Dallas Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jan 18, 2019",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2019_DUBAI",
    "name": "Dubai Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Jan 4, 2019",
    "flag": uae
    },
    {
        "id": "2019_ANAHEIM",
    "name": "Anaheim Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Dec 14, 2018",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2019_HARROGATE",
    "name": "Harrogate Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Dec 15, 2018",
    "flag": uk
    },
    {
        "id": "2019_CHILE2",
    "name": "Chile Special Event #2",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Dec 8, 2018",
    "flag": chile
    },
    {
        "id": "2019_BRISBANE",
    "name": "Brisbane Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Dec 1, 2018",
    "flag": australia
    },
    {
        "id": "2019_ROANOKE",
    "name": "Roanoke Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Nov 23, 2018",
    "flag": usa
    },
    {
        "id": "2019_LILLE",
    "name": "Lille Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Nov 3, 2018",
    "flag": france
    },
    {
        "id": "2019_PORTLAND",
    "name": "Portland Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Oct 26, 2018",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2019_CHILE",
    "name": "Chile Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Oct 21, 2018",
    "flag": chile
    },
    {
        "id": "2019_MEMPHIS",
    "name": "Memphis Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Oct 5, 2018",
    "flag": usa
    },
    {
        "id": "2019_OFFENBACH",
    "name": "Offenbach Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Sep 29, 2018",
    "flag": germany
    },
    {
        "id": "2019_PHILADELPHIA",
    "name": "Philadelphia Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Sep 14, 2018",
    "flag": usa
    },
    {
        "id": "2019_CATARINA",
    "name": "Catarina Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Sep 8, 2018",
    "flag": brazil
    },
    {
        "id": "2019_MELBOURNE",
    "name": "Melbourne Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Sep 1, 2018",
    "flag": australia
    },
    {
        "id": "2018_NASHVILLE_OPEN",
    "name": "Nashville Open",
    "eventType": "worldsOpen",
    "eventLogo": worldsOpen,
    "date": "Aug 25, 2018",
    "flag": usa
    },
    {
        "id": "2018_VALENCIA",
    "name": "Valencia Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Jul 13, 2018",
    "flag": spain
    },
    {
        "id": "2018_MEXICO_CITY",
    "name": "Mexico City Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jun 23, 2018",
    "flag": mexico
    },
    {
        "id": "2018_SHEFFIELD",
    "name": "Sheffield Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jun 16, 2018",
    "flag": uk
    },
    {
        "id": "2018_MEXICO_CITY2",
    "name": "Mexico City Special Event #2",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Jun 16, 2018",
    "flag": mexico
    },
    {
        "id": "2018_RIO",
    "name": "Rio de Janeiro Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Jun 9, 2018",
    "flag": brazil
    },
    {
        "id": "2018_SANTIAGO",
    "name": "Santiago Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jun 2, 2018",
    "flag": chile
    },
    {
        "id": "2018_MADISON",
    "name": "Madison Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jun 1, 2018",
    "flag": usa
    },
    {
        "id": "2018_ROANOKE",
    "name": "Roanoke Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 25, 2018",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2018_MELBOURNE",
    "name": "Melbourne Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 26, 2018",
    "flag": australia
    },
    {
        "id": "2018_CANCUN",
    "name": "Cancun Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "May 26, 2018",
    "flag": mexico
    },
    {
        "id": "2018_TOURS",
    "name": "Tours Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "May 19, 2018",
    "flag": france
    },
    {
        "id": "2018_MEXICO_CITY1",
    "name": "Mexico City Special Event #1",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "May 19, 2018",
    "flag": mexico
    },
    {
        "id": "2018_TORONTO",
    "name": "Toronto Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 11, 2018",
    "flag": canada
    },
    {
        "id": "2018_SLC",
    "name": "Salt Lake City Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 4, 2018",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2018_JAKARTA",
    "name": "Jakarta Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Apr 21, 2018",
    "flag": indonesia
    },
    {
        "id": "2018_SANTIAGO3",
    "name": "Santiago Special Event #3",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Apr 15, 2018",
    "flag": chile
    },
    {
        "id": "2018_SINDELFINGEN",
    "name": "Sindelfingen Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Apr 14, 2018",
    "flag": germany,
    "expanded": true
    },
    {
        "id": "2018_BOGOTA",
    "name": "Bogotá Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Mar 31, 2018",
    "flag": colombia
    },
    {
        "id": "2018_BUENOS_AIRES2",
    "name": "Buenos Aires Special Event #2",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Mar 31, 2018",
    "flag": argentina
    },
    {
        "id": "2018_PERTH",
    "name": "Perth Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Mar 24, 2018",
    "flag": australia
    },
    {
        "id": "2018_PORTLAND",
    "name": "Portland Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Mar 23, 2018",
    "flag": usa
    },
    {
        "id": "2018_CHARLOTTE",
    "name": "Charlotte Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Mar 16, 2018",
    "flag": usa
    },
    {
        "id": "2018_BUENOS_AIRES1",
    "name": "Buenos Aires Special Event #1",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Mar 17, 2018",
    "flag": argentina
    },
    {
        "id": "2018_MANILA",
    "name": "Manila Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Mar 17, 2018",
    "flag": philippines
    },
    {
        "id": "2018_PRAGUE",
    "name": "Prague Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Mar 17, 2018",
    "flag": czechia
    },
    {
        "id": "2018_SANTIAGO2",
    "name": "Santiago Special Event #2",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Mar 17, 2018",
    "flag": chile
    },
    {
        "id": "2018_COSTA_MESA",
    "name": "Costa Mesa Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Mar 2, 2018",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2018_SALVADOR",
    "name": "Salvador Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Mar 3, 2018",
    "flag": brazil
    },
    {
        "id": "2018_SANTIAGO1",
    "name": "Santiago Special Event #1",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Feb 24, 2018",
    "flag": chile
    },
    {
        "id": "2018_COLLINSVILLE",
    "name": "Collinsville Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Feb 16, 2018",
    "flag": usa
    },
    {
        "id": "2018_LIMA",
    "name": "Lima Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Feb 17, 2018",
    "flag": peru
    },
    {
        "id": "2018_MALMO",
    "name": "Malmö Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Feb 17, 2018",
    "flag": sweden
    },
    {
        "id": "2018_SAO_PAULO",
    "name": "Sao Paulo Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jan 27, 2018",
    "flag": brazil
    },
    {
        "id": "2018_LEIPZIG",
    "name": "Leipzig Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jan 27, 2018",
    "flag": germany
    },
    {
        "id": "2018_DALLAS",
    "name": "Dallas Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jan 26, 2018",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2018_ASUNCION",
    "name": "Asuncion Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Jan 20, 2018",
    "flag": paraguay
    },
    {
        "id": "2018_BRISBANE",
    "name": "Brisbane Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Dec 17, 2017",
    "flag": australia
    },
    {
        "id": "2018_MEMPHIS",
    "name": "Memphis Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Dec 15, 2017",
    "flag": usa
    },
    {
        "id": "2018_TURIN",
    "name": "Turin Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Dec 16, 2017",
    "flag": italy
    },
    {
        "id": "2018_SAN_JOSE",
    "name": "San Jose Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Nov 24, 2017",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2018_BELO_HORIZONTE",
    "name": "Belo Horizonte Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Oct 14, 2017",
    "flag": brazil
    },
    {
        "id": "2018_VANCOUVER",
    "name": "Vancouver Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Oct 13, 2017",
    "flag": canada
    },
    {
        "id": "2018_DAYTONA_BEACH",
    "name": "Daytona Beach Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Oct 6, 2017",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2018_BILBAO",
    "name": "Bilbao Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Sep 30, 2017",
    "flag": spain,
    "expanded": true
    },
    {
        "id": "2018_HARTFORD",
    "name": "Hartford Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Sep 29, 2017",
    "flag": usa
    },
    {
        "id": "2018_BREMEN",
    "name": "Bremen Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Sep 16, 2017",
    "flag": germany
    },
    {
        "id": "2018_FORT_WAYNE",
    "name": "Fort Wayne Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Sep 1, 2017",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2018_LIVERPOOL",
    "name": "Liverpool Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jul 29, 2017",
    "flag": uk
    },
    {
        "id": "2017_ANAHEIM_OPEN",
    "name": "Anaheim Open",
    "eventType": "worldsOpen",
    "eventLogo": worldsOpen,
    "date": "Aug 19, 2017",
    "flag": usa
    },
    {
        "id": "2017_PERTH",
    "name": "Perth Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jun 24, 2017",
    "flag": australia
    },
    {
        "id": "2017_MADRID",
    "name": "Madrid Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Jun 24, 2017",
    "flag": spain
    },
    {
        "id": "2017_CURITIBA",
    "name": "Curitiba Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jun 17, 2017",
    "flag": brazil
    },
    {
        "id": "2017_ORIGINS",
    "name": "Origins Game Fair SPE",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Jun 17, 2017",
    "flag": usa
    },
    {
        "id": "2017_AUCKLAND",
    "name": "Auckland Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jun 17, 2017",
    "flag": newZealand
    },
    {
        "id": "2017_SYDNEY",
    "name": "Sydney Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jun 10, 2017",
    "flag": australia
    },
    {
        "id": "2017_MEXICO_CITY",
    "name": "Mexico City Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jun 10, 2017",
    "flag": mexico
    },
    {
        "id": "2017_SANTIAGO",
    "name": "Santiago Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jun 4, 2017",
    "flag": chile
    },
    {
         "id": "2017_MADISON",
    "name": "Madison Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jun 2, 2017",
    "flag": usa
    },
    {
         "id": "2017_BIRMINGHAM",
    "name": "Birmingham Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jun 3, 2017",
    "flag": uk
    },
    {
         "id": "2017_AUSTRIAN_OPEN",
    "name": "Austrian Open",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "May 27, 2017",
    "flag": austria
    },
    {
         "id": "2017_JAKARTA",
    "name": "Jakarta Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 27, 2017",
    "flag": indonesia
    },
    {
         "id": "2017_SEATTLE",
    "name": "Seattle Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 26, 2017",
    "flag": usa
    },
    {
         "id": "2017_CCG",
    "name": "CCG Grand Open",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "May 20, 2017",
    "flag": italy
    },
    {
         "id": "2017_TORONTO",
    "name": "Toronto Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 12, 2017",
    "flag": canada,
    "expanded": true
    },
    {
        "id": "2017_KUALA_LUMPUR",
    "name": "Kuala Lumpur Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 6, 2017",
    "flag": malaysia
    },
    {
        "id": "2017_TREVISO",
    "name": "Treviso Open",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "May 6, 2017",
    "flag": italy
    },
    {
        "id": "2017_SAO_PAULO",
    "name": "São Paulo Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 6, 2017",
    "flag": brazil
    },
    {
        "id": "2017_ROANOKE",
    "name": "Roanoke Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 5, 2017",
    "flag": usa
    },
    {
       "id": "2017_DANISH",
    "name": "Danish Open",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Apr 29, 2017",
    "flag": denmark
    },
    {
       "id": "2017_LYON",
    "name": "Lyon Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Apr 22, 2017",
    "flag": france
    },
    {
       "id": "2017_SLC",
    "name": "Salt Lake City Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Apr 7, 2017",
    "flag": usa
    },
    {
       "id": "2017_AGUADILLA",
    "name": "Aguadilla Special Event",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Apr 1, 2017",
    "flag": puertoRico
    },
    {
       "id": "2017_PORTLAND",
    "name": "Portland Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Mar 24, 2017",
    "flag": usa,
    "expanded": true
    },
    {
       "id": "2017_BUENOS_AIRES",
    "name": "Buenos Aires Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Mar 25, 2017",
    "flag": argentina
    },
    {
       "id": "2017_MALMO",
    "name": "Malmö Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Mar 18, 2017",
    "flag": sweden
    },
    {
       "id": "2017_SHEFFIELD",
    "name": "Sheffield Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Mar 4, 2017",
    "flag": uk
    },
    {
       "id": "2017_COLLINSVILLE",
    "name": "Collinsville Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Mar 3, 2017",
    "flag": usa,
    "expanded": true
    },
    {
       "id": "2017_ANAHEIM",
    "name": "Anaheim Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Feb 17, 2017",
    "flag": usa
    },
    {
       "id": "2017_FORTALEZA",
    "name": "Fortaleza Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Feb 4, 2017",
    "flag": brazil
    },
    {
       "id": "2017_ATHENS",
    "name": "Athens Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jan 13, 2017",
    "flag": usa
    },
    {
       "id": "2017_LEIPZIG",
    "name": "Leipzig Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Jan 14, 2017",
    "flag": germany
    },
    {
       "id": "2017_DUTCH",
    "name": "Dutch Open",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Jan 8, 2017",
    "flag": netherlands
    },
    {
       "id": "2017_DALLAS",
    "name": "Dallas Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Dec 30, 2016",
    "flag": usa
    },
    {
       "id": "2017_SAN_JOSE",
    "name": "San Jose Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Dec 16, 2016",
    "flag": usa,
    "expanded": true
    },
    {
       "id": "2017_FORT_WAYNE",
    "name": "Fort Wayne Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Nov 25, 2016",
    "flag": usa
    },
    {
       "id": "2017_DORTMUND",
    "name": "Dortmund Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Nov 19, 2016",
    "flag": germany
    },
    {
      "id": "2017_PHILADELPHIA",
    "name": "Philadelphia Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Nov 4, 2016",
    "flag": usa,
    "expanded": true
    },
    {
      "id": "2017_LIVERPOOL",
    "name": "Liverpool Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Nov 5, 2016",
    "flag": uk
    },
    {
      "id": "2017_ORLANDO",
    "name": "Orlando Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Oct 14, 2016",
    "flag": usa
    },
    {
      "id": "2017_SPIEL",
    "name": "The SPIEL Special",
    "eventType": "speSeries",
    "eventLogo": speSeries,
    "date": "Oct 15, 2016",
    "flag": germany
    },
    {
      "id": "2017_PHOENIX",
    "name": "Phoenix Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Sep 30, 2016",
    "flag": usa,
    "expanded": true
    },
    {
      "id": "2021_PLAYERS_CUP_25th-anniversary-invitational",
  "name": "Players Cup 25th Anniversary Invitational",
  "eventType": "ptcgo",
  "eventLogo": ptcgo,
  "date": "Aug 14, 2021",
  "flag": online
    },
    {
  "id": "2016_BOSTON",
  "name": "Boston Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 27, 2016",
    "flag": usa,
    "expanded": true
    },
    {
  "id": "2016_HOUSTON",
    "name": "Houston Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Oct 2, 2015",
    "flag": usa,
    "expanded": true
    },
    {
  "id": "1999_MEGA_TROPICAL_BATTLE/juniors",
  "name": "Tropical Mega Battle 1999",
  "eventType": "megaTropicalBattle",
  "eventLogo": megaTropicalBattle,
  "date": "Aug 24, 1999",
  "flag": usa
    },
    {
  "id": "2001_MEGA_TROPICAL_BATTLE/seniors",
  "name": "Tropical Mega Battle 2001",
  "eventType": "megaTropicalBattle",
  "eventLogo": megaTropicalBattle,
  "date": "Aug 25, 2001",
  "flag": usa
    },
    {
  "id": "2002_MEGA_TROPICAL_BATTLE/seniors",
  "name": "Tropical Mega Battle 2002",
  "eventType": "megaTropicalBattle",
  "eventLogo": megaTropicalBattle,
  "date": "Aug 24, 2002",
  "flag": usa
    },
    {
        "id": "2016_PHOENIX",
        "name": "Phoenix Regionals",
        "eventType": "regionals",
        "eventLogo": regionals,
        "date": "Oct 2, 2015",
        "flag": usa,
    "expanded": true
    },
    {
        "id": "2016_FORT_WAYNE",
    "name": "Fort Wayne Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Oct 16, 2015",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2016_LANCASTER",
    "name": "Lancaster Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Oct 9, 2015",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2016_SAN_JOSE",
    "name": "San Jose Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Oct 16, 2015",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2016_VANCOUVER",
    "name": "Vancouver Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Oct 16, 2015",
    "flag": canada,
    "expanded": true
    },
    {
        "id": "2016_HUDDERSFIELD",
    "name": "Huddersfield Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Nov 7, 2015",
    "flag": uk,
    "expanded": true
    },
    {
        "id": "2016_RICHMOND",
  "name": "Richmond Regionals",
  "eventType": "regionals",
  "eventLogo": regionals,
  "date": "Feb 12, 2016",
  "flag": usa,
    "expanded": true
    },
    {
        "id": "2016_COLLINSVILLE",
  "name": "Collinsville Regionals",
  "eventType": "regionals",
  "eventLogo": regionals,
  "date": "Feb 19, 2016",
  "flag": usa,
    "expanded": true
    },
    {
        "id": "2016_ANAHEIM",
  "name": "Anaheim Regionals",
  "eventType": "regionals",
  "eventLogo": regionals,
  "date": "Feb 19, 2016",
  "flag": usa,
    "expanded": true
    },
    {
        "id": "2016_Edmonton",
  "name": "Edmonton Regionals",
  "eventType": "regionals",
  "eventLogo": regionals,
  "date": "May 27, 2016",
  "flag": canada,
    "expanded": true
    },
    {
        "id": "2016_ATHENS",
    "name": "Athens Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 20, 2016",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2016_KANSAS_CITY",
    "name": "Kansas City Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 27, 2016",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2016_TORONTO",
    "name": "Toronto Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 13, 2016",
    "flag": canada,
    "expanded": true
    },
    {
        "id": "2016_SALT_LAKE_CITY",
    "name": "Salt Lake City Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 27, 2016",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2016_SEATTLE",
    "name": "Seattle Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 13, 2016",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2016_MADISON",
    "name": "Madison Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "May 20, 2016",
    "flag": usa,
    "expanded": true
    },
    {
        "id": "2016_BIRMINGHAM",
    "name": "Birmingham Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Nov 14, 2015",
    "flag": uk,
    "expanded": true
    },
    {
        "id": "2015_NATS_SWITZERLAND",
  "name": "Switzerland Nationals 2015",
  "eventType": "nationals",
  "eventLogo": nationals,
  "date": "Jul 2, 2015",
  "flag": switzerland
    },
    {
        "id": "2015_NATS_NORWAY",
    "name": "Norway Nationals 2015",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "May 16, 2015",
    "flag": norway
    },
    {
        "id": "2015_NATS_NETHERLANDS",
    "name": "Netherlands Nationals 2015",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "Jun 6, 2015",
    "flag": netherlands
    },
    {
        "id": "2016_NATS_MEXICO",
    "name": "Mexico Nationals 2016",
    "eventType": "nationals",
    "eventLogo": nationals,
    "date": "Jun 18, 2016",
    "flag": mexico
    },
    {
        "id": "2016_KISSIMMEE",
    "name": "Kissimmee Regionals",
    "eventType": "regionals",
    "eventLogo": regionals,
    "date": "Feb 26, 2016",
    "flag": usa,
    "expanded": true
    },
];

const parseDate = (dateStr) => {
    if (dateStr.startsWith('TBA')) {
        return new Date('9999-12-31');
    }
    return new Date(dateStr);
};

const sortedEvents = tournamentList.sort((a, b) => parseDate(a.date) - parseDate(b.date));

export { sortedEvents };
