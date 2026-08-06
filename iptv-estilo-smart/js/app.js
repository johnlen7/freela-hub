// ===== IPTV Hub - Complete Version with Platform Navigation =====

// Platform Data - Smart TV Style (Rectangular mixed backgrounds)
const platforms = [
    { id: 'netflix', name: 'Netflix', bg: '#ffffff', logo: 'logos/netflix.png', style: 'light' },
    { id: 'youtube', name: 'YouTube', bg: '#ffffff', logo: 'logos/youtube.png', style: 'light' },
    { id: 'prime', name: 'Prime Video', bg: '#ffffff', logo: 'logos/primevideo.png', style: 'light' },
    { id: 'disney', name: 'Disney+', bg: '#ffffff', logo: 'logos/disney.png', style: 'light' },
    { id: 'max', name: 'Max', bg: '#ffffff', logo: 'logos/max.png', style: 'light' },
    { id: 'paramount', name: 'Paramount+', bg: '#ffffff', logo: 'logos/paramount.png', style: 'light' },
    { id: 'apple', name: 'Apple TV+', bg: '#ffffff', logo: 'logos/appletv.png', style: 'light' },
    { id: 'globoplay', name: 'Globoplay', bg: 'linear-gradient(135deg, #E8323C 0%, #FF6B35 100%)', logo: 'logos/globoplay.png', style: 'dark', fullcover: true },
    { id: 'crunchyroll', name: 'Crunchyroll', bg: '#ffffff', logo: 'logos/crunchyroll.png', style: 'light', fullcover: true },
    { id: 'spotify', name: 'Spotify', bg: '#ffffff', logo: 'logos/spotify.png', style: 'light' },
    { id: 'twitch', name: 'Twitch', bg: '#ffffff', logo: 'logos/twitch.png', style: 'light' },
    { id: 'pluto', name: 'Pluto TV', bg: '#000000', logo: 'logos/plutotv.png', style: 'dark', fullcover: true }
];

// Slideshow Data for Hero Section
const heroSlides = [
    {
        title: 'Duna: Parte Dois',
        year: 2024,
        duration: '2h 46min',
        rating: 8.8,
        quality: '4K HDR',
        description: 'Paul Atreides se une aos Fremen enquanto busca vingança contra os conspiradores que destruíram sua família.',
        backdrop: 'https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg'
    },
    {
        title: 'A Bailarina',
        year: 2024,
        duration: '1h 54min',
        rating: 7.0,
        quality: '4K HDR',
        description: 'Eve Macarro é uma assassina que busca vingança contra aqueles que mataram sua família.',
        backdrop: 'https://image.tmdb.org/t/p/original/rIeaf2NLSlw11wT8IoBocHhid1y.jpg'
    },
    {
        title: 'The Electric State',
        year: 2025,
        duration: '2h 10min',
        rating: 7.2,
        quality: '4K HDR',
        description: 'Uma adolescente órfã atravessa o Oeste Americano com um robô misterioso em busca de seu irmão desaparecido.',
        backdrop: 'https://image.tmdb.org/t/p/original/1TZ9Er1xEAKizzKKqYVgJIhNkN2.jpg'
    }
];

const platformSlides = {
    netflix: [
        {
            title: 'Round 6',
            description: 'Centenas de jogadores falidos aceitam um convite para competir em jogos infantis com consequências mortais.',
            backdrop: 'https://image.tmdb.org/t/p/original/oaGvjB0DvdhXhOAuADfHb261ZHa.jpg',
            logo: 'https://cdn.simpleicons.org/netflix/E50914'
        },
        {
            title: 'Strange Things',
            description: 'Quando um garoto desaparece, a cidade toda participa nas buscas. Mas o que encontram são segredos, forças sobrenaturais e uma menina.',
            backdrop: 'https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYkJunU560l.jpg',
            logo: 'https://cdn.simpleicons.org/netflix/E50914'
        },
        {
            title: 'Bridgerton',
            description: 'Os oito irmãos da unida família Bridgerton buscam amor e felicidade na alta sociedade de Londres.',
            backdrop: 'https://image.tmdb.org/t/p/original/luoKpgVwi1E5nQsi7W0UuKHu2Rq.jpg',
            logo: 'https://cdn.simpleicons.org/netflix/E50914'
        }
    ],
    prime: [
        {
            title: 'Fallout',
            description: 'Em um futuro pós-apocalíptico, habitantes dos Vaults são forçados a retornar à superfície iridada.',
            backdrop: 'https://image.tmdb.org/t/p/original/cIgHBLTMbcIkS0yvIrUUVVKLdOz.jpg',
            logo: 'logos/primevideo.png'
        },
        {
            title: 'The Boys',
            description: 'Um grupo de vigilantes parte para derrubar super-heróis corruptos que abusam de seus superpoderes.',
            backdrop: 'https://image.tmdb.org/t/p/original/7c9kX0r19m2d3Z4k3J4l5n6o7.jpg',
            logo: 'logos/primevideo.png'
        },
        {
            title: 'O Senhor dos Anéis: Os Anéis de Poder',
            description: 'O drama épico se passa milhares de anos antes da Sociedade do Anel e acompanha a forja dos anéis de poder.',
            backdrop: 'https://image.tmdb.org/t/p/original/1cQ6c8r4b5n7b7l6J4k3m2n1.jpg',
            logo: 'logos/primevideo.png'
        }
    ],
    disney: [
        {
            title: 'Shogun',
            description: 'Um naufrágio leva um marinheiro inglês ao Japão feudal, onde se envolve nas batalhas pelo poder.',
            backdrop: 'https://image.tmdb.org/t/p/original/pWsD91G2R1Da3AKM3ymr3UoIfRb.jpg',
        },
        {
            title: 'The Mandalorian',
            description: 'As viagens de um caçador de recompensas solitário nos confins da galáxia, longe da autoridade da Nova República.',
            backdrop: 'https://image.tmdb.org/t/p/original/6Lw54zxm6BaEKExrCR56kHTEkL.jpg',
        },
        {
            title: 'Loki',
            description: 'O vilão inconstante Loki retoma seu papel como o Deus da Trapaça em uma nova série que ocorre após Vingadores: Ultimato.',
            backdrop: 'https://image.tmdb.org/t/p/original/8s4h9friP6Ci3adRGahHARVd76E.jpg',
        }
    ],
    max: [
        {
            title: 'The Last of Us',
            description: 'Vinte anos após uma pandemia destruir a civilização, Joel é contratado para tirar Ellie de uma zona de quarentena.',
            backdrop: 'https://image.tmdb.org/t/p/original/u1wHUA0R48FH4WV3sGqjwx3aNZm.jpg',
        },
        {
            title: 'House of the Dragon',
            description: 'A história da Casa Targaryen definida 200 anos antes dos eventos de Game of Thrones.',
            backdrop: 'https://image.tmdb.org/t/p/original/etj8E2o0Bud0HkONVQPjyCkIvpv.jpg',
        },
        {
            title: 'Euphoria',
            description: 'Um grupo de estudantes do ensino médio navega entre drogas, relações sexuais, traumas, redes sociais, amor e amizade.',
            backdrop: 'https://image.tmdb.org/t/p/original/jbTqU6BJMufoMnPSlO4ThrcXs3u.jpg',
        }
    ]
};

let currentSlide = 0;
let platformCurrentSlide = 0;
let slideInterval;
let platformSlideInterval;


// Content Data
const trending = [
    { title: 'Duna: Parte 2', year: 2024, rating: 8.8, poster: 'https://image.tmdb.org/t/p/w500/czembW0Rk1Ke7lCJGahbOhdCuhV.jpg', rank: 1 },
    { title: 'Oppenheimer', year: 2023, rating: 8.9, poster: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', rank: 2 },
    { title: 'Pobres Criaturas', year: 2024, rating: 8.2, poster: 'https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg', rank: 3 },
    { title: 'Barbie', year: 2023, rating: 7.2, poster: 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg', rank: 4 },
    { title: 'Wonka', year: 2023, rating: 7.5, poster: 'https://image.tmdb.org/t/p/w500/qhb1qOilapbapxWQn9jtRCMwXJF.jpg', rank: 5 },
    { title: 'Divertida Mente 2', year: 2024, rating: 8.0, poster: 'https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg', rank: 6 },
    { title: 'Godzilla x Kong', year: 2024, rating: 7.3, poster: 'https://image.tmdb.org/t/p/w500/z1p34vh7dEOnLDmyCrlUVLuoDzd.jpg', rank: 7 },
    { title: 'Napoleão', year: 2023, rating: 6.8, poster: 'https://image.tmdb.org/t/p/w500/jE5o7y9K6pZtWNNMEw3IdpHuncR.jpg', rank: 8 },
    { title: 'Assassinos da Lua', year: 2023, rating: 7.9, poster: 'https://image.tmdb.org/t/p/w500/dB6Krk806zeqd0YNp2ngQ9zXteH.jpg', rank: 9 },
    { title: 'Aquaman 2', year: 2023, rating: 6.5, poster: 'https://image.tmdb.org/t/p/w500/7lTnXOy0iNtBAdRP3TZvaKJ77F6.jpg', rank: 10 }
];

const releases = [
    { title: 'Deadpool & Wolverine', year: 2024, rating: 8.2, poster: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg', badge: 'NOVO' },
    { title: 'Furiosa', year: 2024, rating: 7.8, poster: 'https://image.tmdb.org/t/p/w500/iADOJ8Zymht2JPMoy3R7xceZprc.jpg', badge: 'NOVO' },
    { title: 'Kung Fu Panda 4', year: 2024, rating: 7.4, poster: 'https://image.tmdb.org/t/p/w500/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg', badge: 'NOVO' },
    { title: 'Planeta dos Macacos', year: 2024, rating: 7.5, poster: 'https://image.tmdb.org/t/p/w500/gKkl37BQuKTanygYQG1pyYgLVgf.jpg', badge: 'NOVO' },
    { title: 'Ghostbusters', year: 2024, rating: 6.8, poster: 'https://image.tmdb.org/t/p/w500/e1J2oNzSBdou01sUvriVuoYp0pJ.jpg', badge: 'NOVO' },
    { title: 'IF: Amigos Imaginários', year: 2024, rating: 7.2, poster: 'https://image.tmdb.org/t/p/w500/xbKFv4KF3sVYuWKllLlwWDmuZP7.jpg', badge: 'NOVO' }
];

const series = [
    { title: 'Shogun', year: '1 Temp', rating: 8.9, poster: 'https://image.tmdb.org/t/p/w500/7O4iVfOMQmdCSxhOg1WnzG1AgYT.jpg', platform: 'DISNEY+', color: '#113CCF' },
    { title: 'Fallout', year: '1 Temp', rating: 8.5, poster: 'https://tse4.mm.bing.net/th/id/OIP.qNdU3ejl40mGQHrqVeYGVgHaKk?w=500&h=714&rs=1&pid=ImgDetMain&o=7&rm=3', platform: 'PRIME', color: '#00A8E1' },
    { title: 'The Last of Us', year: '2 Temp', rating: 8.8, poster: 'https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg', platform: 'MAX', color: '#002BE7' },
    { title: 'House of Dragon', year: '2 Temp', rating: 8.4, poster: 'https://image.tmdb.org/t/p/w500/7QMsOTMUswlwxJP0rTTZfmz2tX2.jpg', platform: 'MAX', color: '#002BE7' },
    { title: 'Severance', year: '2 Temp', rating: 8.7, poster: 'https://image.tmdb.org/t/p/w500/lFf6LLrQjYVcHLxXNcqjDJRHBY3.jpg', platform: 'APPLE', color: '#555555' },
    { title: '3 Corpos', year: '1 Temp', rating: 7.8, poster: 'https://image.tmdb.org/t/p/w500/i89GgElKzH0Mz6sLoI5bsWqlVDe.jpg', platform: 'NETFLIX', color: '#E50914' },
    { title: 'Wednesday', year: '1 Temp', rating: 8.2, poster: 'https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg', platform: 'NETFLIX', color: '#E50914' },
    { title: 'The Bear', year: '3 Temp', rating: 8.6, poster: 'https://image.tmdb.org/t/p/w500/sHFlbKS3WLqMnp9t2ghADIJFnuQ.jpg', platform: 'DISNEY+', color: '#113CCF' }
];

const anime = [
    { title: 'Demon Slayer', year: '4 Temp', rating: 8.7, poster: 'https://image.tmdb.org/t/p/w500/xUfRZu2mi8jH6SzQEJGP6tjBuYj.jpg' },
    { title: 'Jujutsu Kaisen', year: '2 Temp', rating: 8.6, poster: 'https://image.tmdb.org/t/p/w500/pvrMKqZAwaHfDWfEOEQbzxRqyso.jpg' },
    { title: 'One Piece', year: 'Ongoing', rating: 8.9, poster: 'https://image.tmdb.org/t/p/w500/cMD9Ygz11zjJzAovURpO75Qg7rT.jpg' },
    { title: 'Attack on Titan', year: 'Final', rating: 9.1, poster: 'https://image.tmdb.org/t/p/w500/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg' },
    { title: 'Solo Leveling', year: '1 Temp', rating: 8.4, poster: 'https://image.tmdb.org/t/p/w500/geCRueV3ElhRTr0xtJuEWJt6dJ1.jpg' },
    { title: 'Frieren', year: '1 Temp', rating: 8.9, poster: 'https://image.tmdb.org/t/p/w500/dqZENchTd7lp5zht7BdlqM7RBhD.jpg' }
];

const channels = [
    { name: 'Globo', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/66/Logo_Rede_Globo.svg', program: 'Jornal Nacional' },
    { name: 'ESPN', logo: 'https://cdn.simpleicons.org/espn/ffffff', program: 'SportsCenter' },
    { name: 'HBO', logo: 'https://cdn.simpleicons.org/hbo/ffffff', program: 'Sessão de Cinema' },
    { name: 'Discovery', logo: 'https://cdn.simpleicons.org/discovery/ffffff', program: 'Documentários' },
    { name: 'Nickelodeon', logo: 'https://cdn.simpleicons.org/nickelodeon/ffffff', program: 'Bob Esponja' },
    { name: 'Cartoon', logo: 'https://cdn.simpleicons.org/cartoonnetwork/ffffff', program: 'Hora de Aventura' }
];

const continueWatching = [
    { title: 'House of Dragon', episode: 'S02E05', progress: 65, poster: 'https://image.tmdb.org/t/p/w500/7QMsOTMUswlwxJP0rTTZfmz2tX2.jpg', remaining: '28min' },
    { title: 'The Last of Us', episode: 'S02E03', progress: 30, poster: 'https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg', remaining: '45min' },
    { title: 'Shogun', episode: 'S01E08', progress: 80, poster: 'https://image.tmdb.org/t/p/w500/7O4iVfOMQmdCSxhOg1WnzG1AgYT.jpg', remaining: '12min' },
    { title: 'Fallout', episode: 'S01E04', progress: 45, poster: 'https://image.tmdb.org/t/p/w500/6X9rEYpknR3bZohN9IBcfJOFgTD.jpg', remaining: '35min' }
];

const docs = [
    { title: 'Nosso Planeta', year: 2019, rating: 9.3, poster: 'https://image.tmdb.org/t/p/w500/m6XQccLxOjiIqMNFVpS4xDzxYMd.jpg' },
    { title: 'O Dilema das Redes', year: 2020, rating: 7.6, poster: 'https://image.tmdb.org/t/p/w500/zlJkQWUALNiPhK49oSgSdmWbJBB.jpg' },
    { title: 'Planeta Terra II', year: 2016, rating: 9.5, poster: 'https://image.tmdb.org/t/p/w500/iKBIs4xQsR2BPk2JVt8rX8CgzVB.jpg' },
    { title: 'Making a Murderer', year: 2018, rating: 8.6, poster: 'https://image.tmdb.org/t/p/w500/8PbS6TKsVblMsXyNymE7cAf1y5G.jpg' },
    { title: 'F1: Dirigir para Viver', year: 2024, rating: 8.7, poster: 'https://image.tmdb.org/t/p/w500/1dwEwC0VQbrg4eqJLgPNXIf0ib.jpg' }
];

const kids = [
    { title: 'Encanto', year: 2021, rating: 7.3, poster: 'https://image.tmdb.org/t/p/w500/4j0PNHkMr5ax3IA8tjtxcmPU3QT.jpg' },
    { title: 'Moana', year: 2016, rating: 7.6, poster: 'https://image.tmdb.org/t/p/w500/5LlNLKHDcVF1xqpk4njblNMabYk.jpg' },
    { title: 'Coco', year: 2017, rating: 8.4, poster: 'https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg' },
    { title: 'Toy Story 4', year: 2019, rating: 7.7, poster: 'https://image.tmdb.org/t/p/w500/w9kR8qbmQ01HWvR2VOSVDjk1f4n.jpg' },
    { title: 'Frozen II', year: 2019, rating: 6.8, poster: 'https://image.tmdb.org/t/p/w500/mINJaa34MtknCYl5AjtNJzWj8cD.jpg' },
    { title: 'Luca', year: 2021, rating: 7.5, poster: 'https://image.tmdb.org/t/p/w500/jTswp6KyDYKtvC52GbHagrZbGvD.jpg' }
];

const action = [
    { title: 'John Wick 4', year: 2023, rating: 7.7, poster: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg' },
    { title: 'Top Gun: Maverick', year: 2022, rating: 8.3, poster: 'https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DG35c4.jpg' },
    { title: 'Mission Impossible 7', year: 2023, rating: 7.8, poster: 'https://image.tmdb.org/t/p/w500/NNxYkU70HPurnNCSiCjYAmacwm.jpg' },
    { title: 'Fast X', year: 2023, rating: 5.8, poster: 'https://image.tmdb.org/t/p/w500/fiVW06jE7z9YnO4trhaMEdclSiC.jpg' },
    { title: 'The Equalizer 3', year: 2023, rating: 6.9, poster: 'https://image.tmdb.org/t/p/w500/b0Ej6fnXAP8fK75hlGb0OQJWM4c.jpg' },
    { title: 'Extraction 2', year: 2023, rating: 7.1, poster: 'https://image.tmdb.org/t/p/w500/7gKI9hpEMcZUQpNgKrkDzJpbnNS.jpg' }
];

// Platform-specific content
const netflixContent = {
    top10: [
        { title: 'A Bailarina', year: 2024, rating: 7.0, poster: 'https://image.tmdb.org/t/p/w500/zrL3C3YPiuFchLgQVYSlYZyx15G.jpg', rank: 1, streamId: 5046773 },
        { title: 'Cidade de Deus', year: 2002, rating: 8.4, poster: 'https://image.tmdb.org/t/p/w500/gfnXixcGC060QcG6JPxN6AMdVsq.jpg', rank: 2, streamId: 5048176 },
        { title: 'De Volta à Ação', year: 2025, rating: 6.8, poster: 'https://image.tmdb.org/t/p/w500/m4gzzzeYRmrwasrBdJmjhBmjS3U.jpg', rank: 3, streamId: 5048210 },
        { title: 'The Electric State', year: 2025, rating: 7.2, poster: 'https://image.tmdb.org/t/p/w500/1TZ9Er1xEAKizzKKqYVgJIhNkN2.jpg', rank: 4, streamId: 5048152 },
        { title: 'O Castelo Animado', year: 2004, rating: 8.4, poster: 'https://image.tmdb.org/t/p/w500/1hTfaEWktMJPxCk5nZNtK7F86C9.jpg', rank: 5, streamId: 5048150 },
        { title: 'Plankton: O Filme', year: 2025, rating: 7.2, poster: 'https://image.tmdb.org/t/p/w500/xODFawcWmxx2vn7rCw3KrdZmtmy.jpg', rank: 6, streamId: 5048157 },
        { title: 'The Witcher: Sereias', year: 2025, rating: 7.0, poster: 'https://image.tmdb.org/t/p/w500/ob2oIUL1gV4pNg7s9oGjNBSI2iF.jpg', rank: 7, streamId: 5048155 },
        { title: 'Meu Amigo Totoro', year: 1988, rating: 8.1, poster: 'https://image.tmdb.org/t/p/w500/ub3oHcMlMgjNMdAeeJonMTZ8som.jpg', rank: 8, streamId: 5048147 }
    ],
    originals: [
        { title: 'Black Doves', year: 2024, rating: 7.9, poster: 'https://image.tmdb.org/t/p/w500/dCULGP2LnBL4G2MTMOFHg6ih5sL.jpg', streamId: 235102 },
        { title: 'Arcane', year: 2024, rating: 9.0, poster: 'https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg', streamId: 232018 },
        { title: 'Outer Banks', year: 2024, rating: 7.8, poster: 'https://image.tmdb.org/t/p/w500/ovDgO2LPfwdVHKVXcBYvjhhvYuT.jpg', streamId: 231420 },
        { title: 'Cobra Kai', year: 2024, rating: 8.1, poster: 'https://image.tmdb.org/t/p/w500/6GDW4EsgsXlYrL1ASb5eCHQK4er.jpg', streamId: 231205 },
        { title: 'A Diplomata', year: 2024, rating: 7.7, poster: 'https://image.tmdb.org/t/p/w500/bLJpWKBqQhXQpjnU7BAaT9DLlPr.jpg', streamId: 230852 },
        { title: 'Emily em Paris', year: 2024, rating: 7.2, poster: 'https://image.tmdb.org/t/p/w500/7YxogbMTG9fSUaHjmAdFfURbIED.jpg', streamId: 229918 }
    ],
    thriller: [
        { title: 'Caso Wallace', year: 2024, rating: 7.5, poster: 'https://image.tmdb.org/t/p/w500/pLqMqfBbTKBuGwcc9yLBzANXMDe.jpg', streamId: 235480 },
        { title: 'O Problema dos 3 Corpos', year: 2024, rating: 8.3, poster: 'https://image.tmdb.org/t/p/w500/i89GgElKzH0Mz6sLoI5bsWqlVDe.jpg', streamId: 224185 },
        { title: 'Bebê Rena', year: 2024, rating: 8.0, poster: 'https://image.tmdb.org/t/p/w500/vflu7Kxgt5oY42DqCRi6fUjVJwN.jpg', streamId: 224012 },
        { title: 'Ripley', year: 2024, rating: 8.4, poster: 'https://image.tmdb.org/t/p/w500/1Kf9LyhMy6sSBPxMmhbpAqR1lkf.jpg', streamId: 223890 },
        { title: 'Fool Me Once', year: 2024, rating: 7.6, poster: 'https://image.tmdb.org/t/p/w500/pPenLQIm8FeYTLSVhGK0Z8lKXQe.jpg', streamId: 220145 }
    ],
    drama: [
        { title: 'Bridgerton', year: 2024, rating: 7.8, poster: 'https://image.tmdb.org/t/p/w500/luoKpgVwi1E5nQsi7W0UuKHu2Rq.jpg', streamId: 225320 },
        { title: 'The Crown', year: 2023, rating: 8.6, poster: 'https://image.tmdb.org/t/p/w500/1M876KPjulVwppEpldhdc8V4o68.jpg', streamId: 218425 },
        { title: 'Supacell', year: 2024, rating: 7.4, poster: 'https://image.tmdb.org/t/p/w500/2Z4DdRmKDpVMsPQdC5KvyxS2lkm.jpg', streamId: 226890 },
        { title: 'A Casa do Dragão', year: 2024, rating: 8.4, poster: 'https://image.tmdb.org/t/p/w500/7QMsOTMUswlwxJP0rTTZfmz2tX2.jpg', streamId: 227015 },
        { title: 'Griselda', year: 2024, rating: 7.9, poster: 'https://image.tmdb.org/t/p/w500/4vBcVMR8APhPJxc8CJSY13YwFNl.jpg', streamId: 220780 }
    ],
    comedy: [
        { title: 'Sintonia', year: 2024, rating: 7.5, poster: 'https://image.tmdb.org/t/p/w500/ldPFx6EgBOC7ukD8JHhsHGNAMNw.jpg', streamId: 228540 },
        { title: 'Os Outros', year: 2024, rating: 7.2, poster: 'https://image.tmdb.org/t/p/w500/xfDJDKfTn4hKMFcP5xVQd8Y8mcZ.jpg', streamId: 227890 },
        { title: 'Too Hot to Handle', year: 2024, rating: 6.8, poster: 'https://image.tmdb.org/t/p/w500/tHLmGqTQHl3cVL0AZaGb6LNb9vM.jpg', streamId: 225120 },
        { title: 'Love is Blind Brasil', year: 2024, rating: 7.0, poster: 'https://image.tmdb.org/t/p/w500/vZd6bGAj6GfxNq3z7DBEwfqNBRz.jpg', streamId: 224650 },
        { title: 'Congela', year: 2024, rating: 6.9, poster: 'https://image.tmdb.org/t/p/w500/4dwD5k23VL0phMsQGxyVBo9eMxK.jpg', streamId: 228120 }
    ],
    intl: [
        { title: 'Round 6 (Squid Game)', year: 2024, rating: 8.2, poster: 'https://image.tmdb.org/t/p/w500/dDlEmu3EZ0Pgg93K2SVNLCjCSvE.jpg', streamId: 235890 },
        { title: 'Alice in Borderland', year: 2024, rating: 8.0, poster: 'https://image.tmdb.org/t/p/w500/20mOwAAPwZ1vLQkw0fvuQHiG7bO.jpg', streamId: 232450 },
        { title: 'Parasita', year: 2019, rating: 8.5, poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', streamId: 198542 },
        { title: 'La Casa de Papel', year: 2021, rating: 8.2, poster: 'https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg', streamId: 185240 },
        { title: 'Elite', year: 2024, rating: 7.5, poster: 'https://image.tmdb.org/t/p/w500/3NTAbAiao4JLzFQw6YxP1YZppM8.jpg', streamId: 229540 }
    ]
};

const primeContent = {
    included: [
        { title: 'Reacher', year: 2024, rating: 8.4, poster: 'https://image.tmdb.org/t/p/w500/oA4LYpJxcbsh6MfG1O8Fn2VxuC0.jpg', streamId: 235120 },
        { title: 'The Boys', year: 2024, rating: 8.7, poster: 'https://image.tmdb.org/t/p/w500/2zmTngn1tYC1AvfnrFLhxeD82hz.jpg', streamId: 228450 },
        { title: 'Fallout', year: 2024, rating: 8.5, poster: 'https://tse4.mm.bing.net/th/id/OIP.qNdU3ejl40mGQHrqVeYGVgHaKk?w=500&h=714&rs=1&pid=ImgDetMain&o=7&rm=3', streamId: 224852 },
        { title: 'Invincible', year: 2024, rating: 8.7, poster: 'https://image.tmdb.org/t/p/w500/dMOpdkrDC5dQxqNydgKxXjBKyAc.jpg', streamId: 222180 },
        { title: 'Jack Ryan', year: 2023, rating: 8.0, poster: 'https://image.tmdb.org/t/p/w500/l9HrdpMgGJgQWUKFbFDhQ9WNxY8.jpg', streamId: 218540 },
        { title: 'Citadel', year: 2023, rating: 7.5, poster: 'https://image.tmdb.org/t/p/w500/5x6UmLk5jBEXpPjM3FdLqxXZioK.jpg', streamId: 232890 }
    ],
    originals: [
        { title: 'O Senhor dos Anéis', year: 2024, rating: 7.5, poster: 'https://image.tmdb.org/t/p/w500/NNC08YmJFFlLi1prBkBr37jwbMv.jpg', streamId: 230125 },
        { title: 'A Roda do Tempo', year: 2024, rating: 7.2, poster: 'https://image.tmdb.org/t/p/w500/rjuVaPVRFMHp4ZcGwJDBUC9lkOc.jpg', streamId: 228840 },
        { title: 'Upload', year: 2024, rating: 7.9, poster: 'https://image.tmdb.org/t/p/w500/c2EZYYTPPuB1HqDDZlBKWxgOqhW.jpg', streamId: 225320 },
        { title: 'Gen V', year: 2023, rating: 7.8, poster: 'https://image.tmdb.org/t/p/w500/8ShTbJDbBDqExmjwEAjdLxDIBzD.jpg', streamId: 218950 },
        { title: 'Maxton Hall', year: 2024, rating: 7.6, poster: 'https://image.tmdb.org/t/p/w500/pZqQmaBgGDGKb7LZ7mTrzYVHJk3.jpg', streamId: 226740 },
        { title: 'Good Omens', year: 2023, rating: 8.1, poster: 'https://image.tmdb.org/t/p/w500/tqJqiQEBgFNc8oTqoRFvXHUmFwC.jpg', streamId: 233580 }
    ],
    action: [
        { title: 'Road House', year: 2024, rating: 7.0, poster: 'https://image.tmdb.org/t/p/w500/8dZgfj2CXVZEavKBzd9DqGKiE7I.jpg', streamId: 223480 },
        { title: 'The Terminal List', year: 2022, rating: 8.1, poster: 'https://image.tmdb.org/t/p/w500/5jdhWhq0stbV3klZoT1rD2AvVS8.jpg', streamId: 198450 },
        { title: 'Tomorrow War', year: 2021, rating: 7.2, poster: 'https://image.tmdb.org/t/p/w500/34nDCQZwaEvsy4CFO5hkGRFDCVU.jpg', streamId: 231250 },
        { title: 'Without Remorse', year: 2021, rating: 5.9, poster: 'https://image.tmdb.org/t/p/w500/rEm96ib0sPiZBADNKBHKBv5bve9.jpg', streamId: 234580 }
    ]
};

const disneyContent = {
    recommended: [
        { title: 'Loki', year: 2023, rating: 8.2, poster: 'https://image.tmdb.org/t/p/w500/voHUmluYmKyleFkTu3lOXQG702u.jpg' },
        { title: 'Ahsoka', year: 2023, rating: 7.6, poster: 'https://image.tmdb.org/t/p/w500/laCJxobHoPVaLQTKxc14Y2zV64J.jpg' },
        { title: 'The Mandalorian', year: 2023, rating: 8.7, poster: 'https://image.tmdb.org/t/p/w500/eU1i6eHXlzMOlEq0ku1Rzq7Y4wA.jpg' },
        { title: 'WandaVision', year: 2021, rating: 7.9, poster: 'https://image.tmdb.org/t/p/w500/glKDfE6btIRcVB5zrjspRIs4r52.jpg' },
        { title: 'Moana 2', year: 2024, rating: 7.5, poster: 'https://image.tmdb.org/t/p/w500/aLVkiINlIeCkcZIzb7XHzPYgO6L.jpg' },
        { title: 'Inside Out 2', year: 2024, rating: 7.6, poster: 'https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg' }
    ],
    marvel: [
        { title: 'Deadpool & Wolverine', year: 2024, rating: 7.8, poster: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg' },
        { title: 'Guardiões da Galáxia 3', year: 2023, rating: 8.0, poster: 'https://image.tmdb.org/t/p/w500/r2J02Z2OpNTctfOSN1Ydgii51I3.jpg' },
        { title: 'Thor: Love and Thunder', year: 2022, rating: 6.3, poster: 'https://image.tmdb.org/t/p/w500/pIkRyD18kl4FhoCNQuWxWu5cBLM.jpg' },
        { title: 'Black Panther: Wakanda', year: 2022, rating: 6.8, poster: 'https://image.tmdb.org/t/p/w500/sv1xJUazXeYqALLGhfMgmYeZLjr.jpg' }
    ],
    starwars: [
        { title: 'Andor', year: 2022, rating: 8.4, poster: 'https://image.tmdb.org/t/p/w500/59SVNwLfoMnZPPB6ukW6dlPxAdI.jpg' },
        { title: 'Obi-Wan Kenobi', year: 2022, rating: 7.1, poster: 'https://image.tmdb.org/t/p/w500/qJRB789ceLryrLvOKrZqLKr2CGf.jpg' },
        { title: 'The Book of Boba Fett', year: 2021, rating: 7.3, poster: 'https://image.tmdb.org/t/p/w500/gNbdjDi1HamTCrfvM9JeA94bNi2.jpg' },
        { title: 'Star Wars: Visions', year: 2023, rating: 7.5, poster: 'https://image.tmdb.org/t/p/w500/8j1RCvQ4zSfvS4eT4aMyg6f4u3x.jpg' }
    ]
};

const maxContent = {
    dc: [
        { title: 'The Batman', year: 2022, rating: 7.8, poster: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg' },
        { title: 'Joker', year: 2019, rating: 8.4, poster: 'https://image.tmdb.org/t/p/w500/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg' },
        { title: 'Aquaman 2', year: 2023, rating: 6.5, poster: 'https://image.tmdb.org/t/p/w500/7lTnXOy0iNtBAdRP3TZvaKJ77F6.jpg' },
        { title: 'The Flash', year: 2023, rating: 6.7, poster: 'https://image.tmdb.org/t/p/w500/rktDFPbfHfUbArZ6OOOKsXcv0Bm.jpg' },
        { title: 'Shazam! 2', year: 2023, rating: 6.0, poster: 'https://image.tmdb.org/t/p/w500/2VK4d3mqqTc7LVZLnLPeRiPaJ71.jpg' },
        { title: 'Blue Beetle', year: 2023, rating: 7.0, poster: 'https://image.tmdb.org/t/p/w500/mXLOHHc1Zeuwsl4xYKjKh2280oL.jpg' }
    ],
    hp: [
        { title: 'Harry Potter e a Pedra Filosofal', year: 2001, rating: 7.9, poster: 'https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg' },
        { title: 'Harry Potter e a Câmara Secreta', year: 2002, rating: 7.7, poster: 'https://image.tmdb.org/t/p/w500/sdEOH0992YZ0QSxgXNIGLq1ToUi.jpg' },
        { title: 'Harry Potter e o Prisioneiro de Azkaban', year: 2004, rating: 8.0, poster: 'https://image.tmdb.org/t/p/w500/aWxwnYoe8p2d2fcxOqtvAtJ72Rw.jpg' },
        { title: 'Harry Potter e o Cálice de Fogo', year: 2005, rating: 7.8, poster: 'https://image.tmdb.org/t/p/w500/fECVtHDD0ue4daWkXajloX421D.jpg' },
        { title: 'Harry Potter e a Ordem da Fênix', year: 2007, rating: 7.7, poster: 'https://image.tmdb.org/t/p/w500/pWTjv8ZIVfw4rS6Zq15h0V69U7I.jpg' },
        { title: 'Harry Potter e o Enigma do Príncipe', year: 2009, rating: 7.7, poster: 'https://image.tmdb.org/t/p/w500/z7uo9zmQdQwU5ZCmQy4Y834Q3aA.jpg' },
        { title: 'Harry Potter e as Relíquias da Morte: Parte 1', year: 2010, rating: 7.8, poster: 'https://image.tmdb.org/t/p/w500/iGoXIpPf7ENBB7wCOY89W0kHETn.jpg' },
        { title: 'Harry Potter e as Relíquias da Morte: Parte 2', year: 2011, rating: 8.1, poster: 'https://image.tmdb.org/t/p/w500/da22e145fVqWKAiB9E2L0fGF3Fp.jpg' }
    ],
    series: [
        { title: 'The Last of Us', year: 2023, rating: 8.8, poster: 'https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg' },
        { title: 'House of the Dragon', year: 2024, rating: 8.4, poster: 'https://image.tmdb.org/t/p/w500/7QMsOTMUswlwxJP0rTTZfmz2tX2.jpg' },
        { title: 'True Detective', year: 2024, rating: 8.0, poster: 'https://image.tmdb.org/t/p/w500/cuV2O5F0tPzkWGMXFoQ2NXGraHH.jpg' },
        { title: 'Euphoria', year: 2022, rating: 8.4, poster: 'https://image.tmdb.org/t/p/w500/jtnfNzqZwN4E32FGGxx1YZaBWWf.jpg' }
    ]
};

// Render Functions
function renderPlatforms() {
    const container = document.getElementById('platforms');
    if (!container) return;
    container.innerHTML = platforms.map(p => `
        <div class="platform-card ${p.fullcover ? 'fullcover' : ''}" data-platform="${p.id}" tabindex="0" style="background: ${p.bg};">
            <img src="${p.logo}" alt="${p.name}" class="platform-logo" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex'">
            <div class="platform-initial" style="display:none">${p.name}</div>
            <span class="platform-name">${p.name}</span>
        </div>
    `).join('');
}

function renderCarousel(containerId, items, type = 'default') {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = items.map((item, idx) => {
        if (type === 'continue') {
            return `
                <div class="content-card continue-card" tabindex="0">
                    <div class="card-image">
                        <img src="${item.poster}" alt="${item.title}" loading="lazy">
                        <div class="card-overlay"><button class="play-btn">▶</button></div>
                        <div class="continue-info">
                            <span class="episode">${item.episode}</span>
                            <span class="remaining">${item.remaining}</span>
                        </div>
                        <div class="progress-bar"><div class="progress-fill" style="width: ${item.progress}%"></div></div>
                    </div>
                    <div class="card-info"><h3 class="card-title">${item.title}</h3></div>
                </div>`;
        }

        const badge = item.rank ? `<span class="card-badge top10"><span class="rank-number">${item.rank}</span></span>` :
            item.badge ? `<span class="card-badge new">${item.badge}</span>` :
                item.platform ? `<span class="card-badge" style="background: ${item.color || '#6366F1'}">${item.platform}</span>` :
                    type === 'anime' ? `<span class="card-badge anime">ANIME</span>` : '';

        return `
            <div class="content-card" tabindex="0">
                <div class="card-image">
                    <img src="${item.poster}" alt="${item.title}" loading="lazy">
                    <div class="card-overlay"><button class="play-btn">▶</button></div>
                    ${badge}
                </div>
                <div class="card-info">
                    <h3 class="card-title">${item.title}</h3>
                    <p class="card-meta"><span class="rating">★ ${item.rating}</span> • ${item.year}</p>
                </div>
            </div>`;
    }).join('');
}

function renderChannels() {
    const container = document.getElementById('channels');
    if (!container) return;
    container.innerHTML = channels.map(c => `
        <div class="channel-card" tabindex="0">
            <div class="channel-preview">
                <div class="live-badge">🔴 AO VIVO</div>
                <div class="channel-program">${c.program}</div>
            </div>
            <div class="channel-info">
                <img src="${c.logo}" alt="${c.name}" class="channel-logo" onerror="this.style.display='none'">
                <span class="channel-name">${c.name}</span>
            </div>
        </div>
    `).join('');
}

// Platform Navigation
function openPlatform(platformId) {
    const panelId = `${platformId}-panel`;
    const panel = document.getElementById(panelId);

    if (panel) {
        document.getElementById('dashboard').style.display = 'none';
        document.getElementById('main-header').style.display = 'none';
        panel.classList.remove('hidden');

        // Render platform-specific content
        if (platformId === 'netflix') {
            renderCarousel('netflix-continue', continueWatching, 'continue');
            renderCarousel('netflix-top10', netflixContent.top10);
            renderCarousel('netflix-originals', netflixContent.originals);
            renderCarousel('netflix-drama', netflixContent.drama);
            renderCarousel('netflix-thriller', netflixContent.thriller);
            renderCarousel('netflix-comedy', netflixContent.comedy);
            renderCarousel('netflix-intl', netflixContent.intl);
            renderCarousel('netflix-action', action);
        } else if (platformId === 'prime') {
            renderCarousel('prime-included', primeContent.included);
            renderCarousel('prime-originals', primeContent.originals);
            renderCarousel('prime-action', primeContent.action);
        } else if (platformId === 'disney') {
            renderCarousel('disney-recommended', disneyContent.recommended);
            renderCarousel('disney-marvel', disneyContent.marvel);
            renderCarousel('disney-starwars', disneyContent.starwars);
        } else if (platformId === 'max') {
            renderCarousel('max-dc', maxContent.dc);
            renderCarousel('max-hp', maxContent.hp);
            renderCarousel('max-series', maxContent.series);
        }
    } else {
        console.log('Panel not implemented yet:', platformId);
        alert(`Painel ${platformId.toUpperCase()} em desenvolvimento!\n\nJá implementados: Netflix, Prime Video, Disney+, Max`);
    }
}

function closePlatform() {
    document.querySelectorAll('.platform-panel').forEach(p => p.classList.add('hidden'));
    document.getElementById('dashboard').style.display = 'block';
    document.getElementById('main-header').style.display = 'flex';
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Event Handlers
function setupEventHandlers() {
    // Platform clicks
    document.addEventListener('click', (e) => {
        const platform = e.target.closest('.platform-card');
        if (platform) {
            openPlatform(platform.dataset.platform);
            return;
        }

        const homeBtn = e.target.closest('#home-btn');
        if (homeBtn) {
            closePlatform();
        }
    });

    // Navigation Logic
    const navLinks = document.querySelectorAll('.header-nav .nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();

            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Hide all pages
            document.querySelectorAll('.main-content').forEach(p => p.classList.add('hidden'));
            document.querySelectorAll('.platform-panel').forEach(p => p.classList.add('hidden'));

            const pageName = link.textContent.trim();

            if (pageName === 'Início') {
                document.getElementById('dashboard').classList.remove('hidden');
            } else if (pageName === 'Filmes') {
                document.getElementById('movies-page').classList.remove('hidden');
                renderCarousel('movies-action', [...trending, ...releases]);
            } else if (pageName === 'Séries') {
                document.getElementById('series-page').classList.remove('hidden');
                renderCarousel('series-top', series);
            } else if (pageName === 'Ao Vivo') {
                document.getElementById('live-page').classList.remove('hidden');
                const liveContainer = document.getElementById('live-channels-grid');
                if (liveContainer) liveContainer.innerHTML = document.getElementById('channels').innerHTML;
            } else if (pageName === 'Minha Lista') {
                document.getElementById('mylist-page').classList.remove('hidden');
                renderCarousel('my-list-grid', [...trending.slice(0, 3), ...series.slice(0, 3)]);
            }
        });
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.key === 'Backspace') {
            closePlatform();
            // Go back to home if on other pages
            if (document.getElementById('dashboard').classList.contains('hidden') &&
                document.querySelectorAll('.platform-panel.hidden').length === document.querySelectorAll('.platform-panel').length) {
                navLinks[0].click(); // Simulate click on "Início"
            }
            e.preventDefault();
        }

        const focusable = Array.from(document.querySelectorAll('[tabindex="0"]:not(.hidden [tabindex="0"])'));
        const current = document.activeElement;
        const index = focusable.indexOf(current);

        if (e.key === 'ArrowRight' && index < focusable.length - 1) {
            focusable[index + 1].focus();
            focusable[index + 1].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            e.preventDefault();
        } else if (e.key === 'ArrowLeft' && index > 0) {
            focusable[index - 1].focus();
            focusable[index - 1].scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
            e.preventDefault();
        } else if (e.key === 'Enter' && current.classList.contains('platform-card')) {
            openPlatform(current.dataset.platform);
            e.preventDefault();
        }
    });
}

// Slideshow Functions
function updateHeroSlide(index) {
    const slide = heroSlides[index];
    const heroSection = document.querySelector('#dashboard .hero-section');
    if (!heroSection) return;

    // Update backdrop
    const backdrop = heroSection.querySelector('.hero-backdrop');
    if (backdrop) {
        backdrop.style.backgroundImage = `url('${slide.backdrop}')`;
    }

    // Update content
    const title = heroSection.querySelector('.hero-title');
    const meta = heroSection.querySelector('.hero-meta');
    const description = heroSection.querySelector('.hero-description');

    if (title) title.textContent = slide.title;
    if (meta) {
        meta.innerHTML = `
            <span class="rating">★ ${slide.rating}</span>
            <span>${slide.year}</span>
            <span>${slide.duration}</span>
            <span class="quality">${slide.quality}</span>
        `;
    }
    if (description) description.textContent = slide.description;

    // Update indicators
    document.querySelectorAll('.slide-indicator').forEach((ind, i) => {
        ind.classList.toggle('active', i === index);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % heroSlides.length;
    updateHeroSlide(currentSlide);
}

function startSlideshow() {
    slideInterval = setInterval(nextSlide, 5000);
}

function stopSlideshow() {
    clearInterval(slideInterval);
}

function goToSlide(index) {
    stopSlideshow();
    currentSlide = index;
    updateHeroSlide(currentSlide);
    startSlideshow();
}

// Init
document.addEventListener('DOMContentLoaded', () => {
    renderPlatforms();
    renderCarousel('continue', continueWatching, 'continue');
    renderCarousel('trending', trending);
    renderCarousel('releases', releases);
    renderCarousel('series', series);
    renderCarousel('anime', anime, 'anime');
    renderCarousel('docs', docs);
    renderCarousel('kids', kids);
    renderCarousel('action', action);
    renderChannels();
    setupEventHandlers();
    startSlideshow();
});

// Expose closePlatform globally for onclick
window.closePlatform = closePlatform;
window.goToSlide = goToSlide;
