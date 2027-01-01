import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import styled from 'styled-components';
import SidebarComponent from '../SideContent/SideContent'
import article1 from '../Articles/whenModernBecomesRetro';
import article2 from '../Articles/forgottenFormat';
import article3 from '../Articles/problemsof2010';
import article4 from '../Articles/legend-points';
import '../css/articles.css';
import { Helmet } from 'react-helmet';
import fluffychompImg from '../assets/article-images/fluffychomp.png';
import tinaimg from '../assets/article-images/13498118540092.jpg';
import sixprizesscreensho from '../assets/article-images/sixprizes-2.0-2012-04-19-crop.webp';
import pookahoohimg from '../assets/article-images/pumpupsmash.png';
import pokecatcher from '../assets/article-images/en_US-BW2-095-pokemon_catcher.jpg';
import darkraiHydreigon from '../assets/article-images/hydreigondarkrai.png';
import terrakionmewtwodar from '../assets/article-images/terrakionmewtwodar.png';
import rayeels from '../assets/article-images/rayeels.png';
import empogor from '../assets/article-images/empogor.png';
import hoohex from '../assets/article-images/hooh.png';
import tornadusterrak from '../assets/article-images/tornkion.png';
import sshEvsBanner from '../assets/article-images/sw-evs-banner.png';
import sshBrsBanner from '../assets/article-images/sw-brs-banner.png';
import swlorBanner from '../assets/article-images/sw-lor-banner.png';
import btspalBanner from '../assets/article-images/bts-pal-banner.png';
import btspafBanner from '../assets/article-images/bts-paf-banner.png';
import melbourne22Image from '../assets/article-images/melbourne22.png';
import worlds04 from '../assets/article-images/2004worlds.jpg';
import LegendPointsBreakdown from './LegendPointsBreakdown';
import AuthorBio from './AuthorBio';

const worlds25image = 'https://media.api.sf.gov/original_images/the-arena-experience.webp';
const graphTheory = 'https://upload.wikimedia.org/wikipedia/commons/8/89/4-tournament.svg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original';
const seniorsPlaying = 'https://i0.wp.com/www.theassemblync.com/wp-content/uploads/2025/05/4.13.25-Pokemon-01829.jpg?resize=1200%2C800&ssl=1';
const walkinInNats = 'https://www.timeforkids.com/wp-content/uploads/2026/10/G2_261023_cover_hero.jpg';

const ArticleContainer = styled.article`
    width: 100%;
    color: ${({ theme }) => theme.text};
    --article-accent: #1290eb;
    .top-article-image {
    display: block;
    width: 80%;
    height: 300px;
    object-fit: cover;
    object-position: center;
    border-top-left-radius: 15px;
    border-top-right-radius: 15px;
}
    .articles-toggle-top a {color: ${({ theme }) => theme.text};}
`;

const ArticleComponent = () => {
  const { articleId } = useParams();
  const [article, setArticle] = useState(null);

  useEffect(() => {
    console.log(`Fetching article with ID: ${articleId}`);

    const articles = {
      'when-modern-becomes-retro': article1,
      'forgotten-format': article2,
      'problems-of-2010': article3,
      'legend-points': article4,
    };

    const selectedArticle = articles[articleId];
    if (selectedArticle) {
      let updatedContent = selectedArticle.content
        .replace(
          '{{fluffychompImage}}',
          `<a href='https://alexwilsonnc.github.io/ptcg-legends-legacy/decks-by-era/2012/bw-drx' target='_blank'>
            <img class='decklist-image' src='${fluffychompImg}' alt='FluffyChomp Deck Image' />
          </a><br>`
        )
        .replace(
          '{{tinasetImage}}',
          `<a href='https://alexwilsonnc.github.io/ptcg-legends-legacy/decks-by-era/2012/bw-drx' target='_blank'>
          <img class='decklist-image' src='${tinaimg}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{pookahooh}}',
          `<a href='https://alexwilsonnc.github.io/ptcg-legends-legacy/decks-by-era/2012/bw-drx' target='_blank'>
          <img class='decklist-image' src='${pookahoohimg}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{pokemoncatcher}}',
          `<img class='article-pokemon-card-med' src='${pokecatcher}' alt='article Image' />`
        )
        .replace(
          '{{darkraiHydreigonImg}}',
          `<a href='https://alexwilsonnc.github.io/ptcg-legends-legacy/decks-by-era/2012/bw-drx' target='_blank'>
          <img class='decklist-image' src='${darkraiHydreigon}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{empogor}}',
          `<a href='https://alexwilsonnc.github.io/ptcg-legends-legacy/decks-by-era/2012/bw-drx' target='_blank'>
          <img class='decklist-image' src='${empogor}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{hoohex}}',
          `<a href='https://alexwilsonnc.github.io/ptcg-legends-legacy/decks-by-era/2012/bw-drx' target='_blank'>
          <img class='decklist-image' src='${hoohex}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{tornadusterrak}}',
          `<a href='https://alexwilsonnc.github.io/ptcg-legends-legacy/decks-by-era/2012/bw-drx' target='_blank'>
          <img class='decklist-image' src='${tornadusterrak}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{terrakionmewtwodar}}',
          `<a href='https://alexwilsonnc.github.io/ptcg-legends-legacy/decks-by-era/2012/bw-drx' target='_blank'>
          <img class='decklist-image' src='${terrakionmewtwodar}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{rayeels}}',
          `<a href='https://alexwilsonnc.github.io/ptcg-legends-legacy/decks-by-era/2012/bw-drx' target='_blank'>
          <img class='decklist-image' src='${rayeels}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{sixprizesscreenshot}}',
          `<a href='https://alexwilsonnc.github.io/ptcg-legends-legacy/decks-by-era/2012/bw-drx' target='_blank'>
          <img class='decklist-image' src='${sixprizesscreensho}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{worlds04}}',
          `<img class='decklist-image' src='${worlds04}' alt='2004 world championships' />
          <br>`
        )
        .replace(
          '{{worlds25image}}',
          `<img class='decklist-image' src='${worlds25image}' alt='2025 Pokémon World Championships' />
          <br>`
        )
        .replace(
          '{{graphTheory}}',
          `<img class='center small-image' src='${graphTheory}' alt='graph theory' />
          <br>`
        )
        .replace(
          '{{seniorsPlaying}}',
          `<img class='decklist-image' src='${seniorsPlaying}' alt='senior division players competing' />
          <br>`
        )
        .replace(
          '{{walkinInNats}}',
          `<img class='decklist-image' src='${walkinInNats}' alt='walking into a tournament' />
          <br>`
        )
        .replace(
          '{{sshEvsBanner}}',
          `
          <img class='decklist-image' src='${sshEvsBanner}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{sshBrsBanner}}',
          `
          <img class='decklist-image' src='${sshBrsBanner}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{swlorBanner}}',
          `
          <img class='decklist-image' src='${swlorBanner}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{btspalBanner}}',
          `
          <img class='decklist-image' src='${btspalBanner}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{btspafBanner}}',
          `
          <img class='decklist-image' src='${btspafBanner}' alt='article Image' /></a>
          <br>`
        )
        .replace(
          '{{melbourne22Image}}',
          `
          <img class='decklist-image' src='${melbourne22Image}' alt='article Image' /></a>
          <br>`
        )
        ;

      setArticle({ ...selectedArticle, content: updatedContent });
    }
  }, [articleId]);

  if (!article) {
    console.log('No article found, rendering loading state or error message.');
    return <div>Loading...</div>;
  }

  console.log('Article found, rendering article content:', article);

  const moveHeaderImgDown = article.imgMoveDown ? 'move-article-img-down' : '';
  const canonicalUrl =
    `https://www.ptcglegends.com/articles/${articleId}`;

  const description =
    article.description ||
    article.sneakPeakText ||
    article.title;

  const absoluteImageUrl = new URL(
    article.headerImage,
    'https://www.ptcglegends.com'
  ).href;

  const publishedDate = article.datePublished;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: description,
    image: [absoluteImageUrl],
    ...(publishedDate && {
      datePublished: publishedDate
    }),
    ...(article.dateModified && {
      dateModified: article.dateModified
    }),
    author: {
      '@type': article.author === 'PTCG Legends'
        ? 'Organization'
        : 'Person',
      name: article.author,
      ...(article.authorSocialLink && {
        url: article.authorSocialLink
      })
    },
    publisher: {
      '@type': 'Organization',
      name: 'PTCG Legends',
      url: 'https://www.ptcglegends.com'
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': canonicalUrl
    },
    inLanguage: 'en'
  };
  return (
    <div className='new-homepage'>
      <Helmet>
        <title>{article.title} | PTCG Legends</title>

        <meta name="description" content={description} />

        <link rel="canonical" href={canonicalUrl} />

        {/* Open Graph */}
        <meta property="og:type" content="article" />
        <meta property="og:site_name" content="PTCG Legends" />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:image" content={absoluteImageUrl} />
        <meta
          property="og:image:alt"
          content={article.headerImageAlt || article.title}
        />
        <meta property="og:locale" content="en_US" />

        {publishedDate && (
          <meta
            property="article:published_time"
            content={publishedDate}
          />
        )}

        {article.dateModified && (
          <meta
            property="article:modified_time"
            content={article.dateModified}
          />
        )}

        {/* Twitter / X */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={absoluteImageUrl} />
        <meta
          name="twitter:image:alt"
          content={article.headerImageAlt || article.title}
        />

        {/* Structured article data */}
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
      </Helmet>
      <ArticleContainer className='article-container'>
        <div className='articles-toggle-top'>
          <a href='/'>Home</a>&nbsp;/&nbsp;<a href='/articles/all'>Articles</a>&nbsp;/&nbsp;<a style={{ color: '#1290eb' }}>...</a>
        </div>
        <div className='article-title'>
          <h1>{article.title}</h1>
          <p>By: {article.author} | <a href={article.authorSocialLink} target='_blank'>{article.authorSocial}</a> | {article.date}</p>
        </div>

        <img
          className={`top-article-image ${moveHeaderImgDown}`}
          src={article.headerImage}
          alt={article.headerImageAlt || ''}
          fetchPriority="high"
          loading="eager"
        />

        <nav
          className="table-of-contents"
          aria-labelledby="toc-heading"
        >
          <div className="toc-header">
            <h2 id="toc-heading">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M9 6h11M9 12h11M9 18h11" />
                <path d="M4 6h.01M4 12h.01M4 18h.01" />
              </svg>
              Table of Contents
            </h2>

            <span className="toc-count">
              {article.tableOfContents.length} sections
            </span>
          </div>

          <ol className="toc-list">
            {article.tableOfContents.map((item, index) => (
              <li key={item.id}>
                <a href={`#${item.id}`}>
                  <span className="toc-number" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <span>{item.text}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="article-content">
          {article.content
            .split('{{legendPointsBreakdown}}')
            .map((html, index) => (

              <React.Fragment key={index}>

                {index > 0 && (
                  <LegendPointsBreakdown />
                )}

                <div
                  dangerouslySetInnerHTML={{
                    __html: html
                  }}
                />

              </React.Fragment>

            ))}

          {!article.content.includes("author-bio") && (
            <AuthorBio author={article.author} />
          )}
        </div>

      </ArticleContainer>
      <SidebarComponent></SidebarComponent>
    </div>
  );
};

export default ArticleComponent;
