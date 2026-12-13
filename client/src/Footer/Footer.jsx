import '../css/footer.css';
import React from 'react';
import twitterIcon from '../assets/social-media-icons/x.png';
import discordIcon from '../assets/social-media-icons/community.png';
import patreonIcon from '../assets/social-media-icons/support.png';
import emailIcon from '../assets/social-media-icons/contact.png';
import hoohSprite from '../assets/footer/ho-oh.png';
import lugiaSprite from '../assets/footer/lugia.png';
import tcgPlayerLogo from '../assets/social-media-icons/tcgplayer.png';
import legendsLogo from '../assets/logos/logo-darkmode.png';

function Footer() {
    return (
        <footer className='site-footer'>
            <div className='footer-affiliate-wrapper'>
                <a
                    href='https://partner.tcgplayer.com/PTCG_Legends'
                    target='_blank'
                    rel='noopener noreferrer sponsored'
                    className='tcgplayer-affiliate-advert'
                >
                    <img src={tcgPlayerLogo} alt='TCGplayer' />

                    <div>
                        <strong>Support PTCG Legends</strong>
                        <p>
                            Shop for cards on TCGplayer using our affiliate link!
                        </p>
                    </div>
                </a>
            </div>
            <div className='footer-content'>

                {/* Branding */}
                <div className='footer-brand-column'>
                    <a className='legends-brand' href='/'>
                        <h1>PTCG <span className='legends-font-footer'>Legends</span></h1>
                    </a>
                    <hr className='footer-hr' />
                </div>

                {/* Useful Links */}
                <div className='footer-links-column'>
                    <p className='useful-links'>Quick Links</p>
                    <hr className='footer-hr' />

                    <div className='usefuls'>
                        <div className='useful-row1'>
                            <a href='/'>Home</a>
                            <a href='/tournaments/completed'>Completed Events</a>
                            <a href='/tournaments/upcoming'>Upcoming Events</a>
                            <a href='/decks'>Decks</a>
                            <a href='/cards/DLR'>Cards</a>
                            <a href='/players'>Players</a>
                        </div>

                        <div className='useful-row2'>
                            <a href='/about'>About</a>
                            <a href='/archive-updates'>Archive Updates</a>
                            <a href='/articles/all'>Articles</a>
                            <a href='/deckbuilder'>Deck Builder</a>
                            <a href='/rules-by-era'>Rules by Era</a>
                            <a href='/worlds-booklets'>Worlds Booklets</a>
                        </div>
                    </div>
                </div>

                {/* Socials */}
                <div className='footer-social-column'>
                    <p className='useful-links'>Connect With Us</p>
                    <hr className='footer-hr' />

                    <div className='footer-socials'>
                        <a
                            href='https://twitter.com/PTCG_Legends'
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            <img src={twitterIcon} alt='' />
                            <span>Follow us on X / Twitter</span>
                        </a>

                        <a
                            href='https://discord.com/invite/P8vKM8REr4'
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            <img src={discordIcon} alt='' />
                            <span>Join our Discord Community</span>
                        </a>

                        <a
                            href='https://www.patreon.com/PTCGLegends'
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            <img src={patreonIcon} alt='' />
                            <span>Support us on Patreon</span>
                        </a>

                        <a href='mailto:ptcglegends@gmail.com'>
                            <img src={emailIcon} alt='' />
                            <span>Send us an Email</span>
                        </a>
                    </div>
                </div>

                {/* Copyright Disclaimer */}
                <div className='footer-disclaimer'>
                    <p>
                        The literal and graphical information presented on
                        this website about the Pokémon Trading Card Game,
                        including sprites, card text, images and
                        tournament-related content, are copyrights of The
                        Pokémon Company (Pokémon), Nintendo, Game Freak,
                        Creatures, Play! Pokémon, and/or Wizards of the Coast.
                        This website is not produced by, endorsed by,
                        supported by, or affiliated with The Pokémon Company
                        (Pokémon), Nintendo, Game Freak, Creatures,
                        Play! Pokémon, nor Wizards of the Coast.
                    </p>

                    <p>
                        This website is simply a place for Pokémon TCG fans
                        to look at events and results from the greatest
                        game in history!
                    </p>
                </div>
            </div>

            {/* Affiliate Link */}


            {/* Bottom Bar */}
            <div className='bottom-footer'>
                <img
                    className='invert-parallel'
                    src={hoohSprite}
                    alt=''
                />

                <div className='bottom-footer-text'>
                    <span>PTCG Legends</span>

                    <span className='footer-separator'>|</span>

                    <span>Web Design: Alex Wilson</span>

                    <span className='footer-separator'>|</span>

                    <span>
                        Find me here:{' '}
                        <a
                            href='https://twitter.com/alexwilsonTCG'
                            target='_blank'
                            rel='noopener noreferrer'
                        >
                            @alexwilsonTCG
                        </a>
                    </span>
                </div>

                <img src={lugiaSprite} alt='' />
            </div>
        </footer>
    );
}

export default Footer;