const https = require('https');

const candidates = [
    // Harry Potter 1
    { title: 'HP1', url: 'https://image.tmdb.org/t/p/w500/wuMc08IPKEatf9rnMNXvIDxqP4W.jpg' },
    { title: 'HP1_Alt', url: 'https://image.tmdb.org/t/p/w500/l1nJoG93E7b1sP3x3a3g7G7xG8m.jpg' }, // typo on purpose to test? No, looking for real ones.

    // Harry Potter 2
    { title: 'HP2', url: 'https://image.tmdb.org/t/p/w500/sdEOH0992YZ0QSxgXNIGLq1ToUi.jpg' },
    { title: 'HP2_Alt', url: 'https://image.tmdb.org/t/p/w500/f87j3b8bV1L8d9X068565.jpg' },

    // Harry Potter 3
    { title: 'HP3', url: 'https://image.tmdb.org/t/p/w500/aWxwnYoe8p2d2fcxOqtvAtJ72Rw.jpg' },
    { title: 'HP3_Alt', url: 'https://image.tmdb.org/t/p/w500/1stkr3b5k2G2a7z1b4.jpg' },

    // Harry Potter 4
    { title: 'HP4', url: 'https://image.tmdb.org/t/p/w500/fECVtHDD0ue4daWkXajloX421D.jpg' },

    // Harry Potter 5
    { title: 'HP5', url: 'https://image.tmdb.org/t/p/w500/pWTjv8ZIVfw4rS6Zq15h0V69U7I.jpg' },

    // Harry Potter 6
    { title: 'HP6', url: 'https://image.tmdb.org/t/p/w500/z7uo9zmQdQwU5ZCmQy4Y834Q3aA.jpg' },

    // Harry Potter 7-1
    { title: 'HP7-1', url: 'https://image.tmdb.org/t/p/w500/iGoXIpPf7ENBB7wCOY89W0kHETn.jpg' },

    // Harry Potter 7-2
    { title: 'HP7-2', url: 'https://image.tmdb.org/t/p/w500/da22e145fVqWKAiB9E2L0fGF3Fp.jpg' }
];

function checkImage(item) {
    return new Promise((resolve) => {
        const req = https.request(item.url, { method: 'HEAD', timeout: 5000 }, (res) => {
            console.log(`${item.title}: ${res.statusCode} - ${item.url}`);
            resolve();
        });
        req.on('error', () => {
            console.log(`${item.title}: ERROR`);
            resolve();
        });
        req.on('timeout', () => {
            console.log(`${item.title}: TIMEOUT`);
            req.destroy();
            resolve();
        });
        req.end();
    });
}

async function run() {
    console.log('Testing IDs...');
    for (const c of candidates) {
        await checkImage(c);
    }
}

run();
