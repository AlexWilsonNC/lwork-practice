import React from 'react';

const authorProfiles = {
    'Alex Wilson': {
        name: 'Alex Wilson',
        image: '/assets/authors/alexwilson.jpg',
        social: '@alexwilsonTCG',
        socialLink: 'https://twitter.com/alexwilsonTCG',
        role: 'Creator of PTCG Legends',
        credentials: [
            { icon: 'trophy', text: '2× Regional Champion' },
            { icon: 'globe', text: 'Worlds Competitor' },
            { icon: 'history', text: 'Retro TCG Enthusiast' }
        ],
        bio: "Alex's love for Pokémon began in kindergarten with Pokémon Silver on the Game Boy Color. A lifelong card collector, he discovered the competitive side of the Pokémon TCG in 2011 when he attended his first prerelease and has been playing ever since. His passion for retro formats and preserving the game's competitive history eventually led him to create PTCG Legends."
    }
};

const CredentialIcon = ({ type }) => {
    const paths = {
        trophy: (
            <>
                <path d="M8 21h8M12 17v4M7 4h10v8a5 5 0 0 1-10 0V4Z" />
                <path d="M7 6H3v3a4 4 0 0 0 4 4M17 6h4v3a4 4 0 0 1-4 4" />
            </>
        ),
        globe: (
            <>
                <circle cx="12" cy="12" r="9" />
                <ellipse cx="12" cy="12" rx="4" ry="9" />
                <path d="M3 12h18" />
            </>
        ),
        history: (
            <>
                <path d="M3 12a9 9 0 1 1 3 6.7M3 5v7h7" />
                <path d="M12 7v5l3 2" />
            </>
        )
    };

    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
        >
            {paths[type]}
        </svg>
    );
};

const AuthorBio = ({ author }) => {
    const profile = authorProfiles[author];

    if (!profile) return null;

    return (
        <aside className="author-bio author-bio-modern">
            <span className="author-label">
                ABOUT THE AUTHOR
            </span>

            <div className="author-img">
                <img
                    src={profile.image}
                    alt={profile.name}
                    loading="lazy"
                />

                <div className="author-identity">
                    <p className="author-name">
                        {profile.name}
                    </p>

                    <a
                        className="author-social"
                        href={profile.socialLink}
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        {profile.social}
                    </a>

                    <p className="author-role">
                        {profile.role}
                    </p>
                </div>
            </div>

            <div className="author-credentials">
                {profile.credentials.map(credential => (
                    <span
                        key={credential.text}
                        className={
                            credential.icon === 'trophy'
                                ? 'author-champion'
                                : ''
                        }
                    >
                        <CredentialIcon type={credential.icon} />
                        {credential.text}
                    </span>
                ))}
            </div>

            <p className="author-description">
                {profile.bio}
            </p>
        </aside>
    );
};

export default AuthorBio;