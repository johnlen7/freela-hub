// Script para testar URLs de imagens dos filmes
// Execute com: node test-images.js

const https = require('https');

// Extrair as URLs do app.js
const imageUrls = [
    // Trending
    { title: 'Duna: Parte 2', url: 'https://image.tmdb.org/t/p/w500/czembW0Rk1Ke7lCJGahbOhdCuhV.jpg' },
    { title: 'Oppenheimer', url: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg' },
    { title: 'Pobres Criaturas', url: 'https://image.tmdb.org/t/p/w500/kCGlIMHnOm8JPXq3rXM6c5wMxcT.jpg' },
    { title: 'Barbie', url: 'https://image.tmdb.org/t/p/w500/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg' },
    { title: 'Wonka', url: 'https://image.tmdb.org/t/p/w500/qhb1qOilapbapxWQn9jtRCMwXJF.jpg' },
    { title: 'Divertida Mente 2', url: 'https://image.tmdb.org/t/p/w500/vpnVM9B6NMmQpWeZvzLvDESb2QY.jpg' },
    { title: 'Godzilla x Kong', url: 'https://image.tmdb.org/t/p/w500/z1p34vh7dEOnLDmyCrlUVLuoDzd.jpg' },
    { title: 'Napoleão', url: 'https://image.tmdb.org/t/p/w500/jE5o7y9K6pZtWNNMEw3IdpHuncR.jpg' },
    { title: 'Assassinos da Lua', url: 'https://image.tmdb.org/t/p/w500/dB6Krk806zeqd0YNp2ngQ9zXteH.jpg' },
    { title: 'Aquaman 2', url: 'https://image.tmdb.org/t/p/w500/7lTnXOy0iNtBAdRP3TZvaKJ77F6.jpg' },

    // Releases
    { title: 'Deadpool Wolverine', url: 'https://image.tmdb.org/t/p/w500/8cdWjvZQUExUUTzyp4t6EDMubfO.jpg' },
    { title: 'Furiosa', url: 'https://image.tmdb.org/t/p/w500/iADOJ8Zymht2JPMoy3R7xceZprc.jpg' },
    { title: 'Kung Fu Panda 4', url: 'https://image.tmdb.org/t/p/w500/kDp1vUBnMpe8ak4rjgl3cLELqjU.jpg' },
    { title: 'Planeta Macacos', url: 'https://image.tmdb.org/t/p/w500/gKkl37BQuKTanygYQG1pyYgLVgf.jpg' },
    { title: 'Ghostbusters', url: 'https://image.tmdb.org/t/p/w500/e1J2oNzSBdou01sUvriVuoYp0pJ.jpg' },
    { title: 'IF Amigos', url: 'https://image.tmdb.org/t/p/w500/xbKFv4KF3sVYuWKllLlwWDmuZP7.jpg' },

    // Series
    { title: 'Shogun', url: 'https://image.tmdb.org/t/p/w500/7O4iVfOMQmdCSxhOg1WnzG1AgYT.jpg' },
    { title: 'Fallout', url: 'https://image.tmdb.org/t/p/w500/AnsSKR4yYjGluobhvjSpBLLwIZ5.jpg' },
    { title: 'Last of Us', url: 'https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg' },
    { title: 'House Dragon', url: 'https://image.tmdb.org/t/p/w500/7QMsOTMUswlwxJP0rTTZfmz2tX2.jpg' },
    { title: 'Severance', url: 'https://image.tmdb.org/t/p/w500/lFf6LLrQjYVcHLxXNcqjDJRHBY3.jpg' },
    { title: '3 Corpos', url: 'https://image.tmdb.org/t/p/w500/i89GgElKzH0Mz6sLoI5bsWqlVDe.jpg' },
    { title: 'Wednesday', url: 'https://image.tmdb.org/t/p/w500/9PFonBhy4cQy7Jz20NpMygczOkv.jpg' },
    { title: 'The Bear', url: 'https://image.tmdb.org/t/p/w500/sHFlbKS3WLqMnp9t2ghADIJFnuQ.jpg' },

    // Anime
    { title: 'Demon Slayer', url: 'https://image.tmdb.org/t/p/w500/xUfRZu2mi8jH6SzQEJGP6tjBuYj.jpg' },
    { title: 'Jujutsu Kaisen', url: 'https://image.tmdb.org/t/p/w500/pvrMKqZAwaHfDWfEOEQbzxRqyso.jpg' },
    { title: 'One Piece', url: 'https://image.tmdb.org/t/p/w500/cMD9Ygz11zjJzAovURpO75Qg7rT.jpg' },
    { title: 'Attack Titan', url: 'https://image.tmdb.org/t/p/w500/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg' },
    { title: 'Solo Leveling', url: 'https://image.tmdb.org/t/p/w500/geCRueV3ElhRTr0xtJuEWJt6dJ1.jpg' },
    { title: 'Frieren', url: 'https://image.tmdb.org/t/p/w500/dqZENchTd7lp5zht7BdlqM7RBhD.jpg' },

    // Netflix Top 10
    { title: 'A Bailarina', url: 'https://image.tmdb.org/t/p/w500/zrL3C3YPiuFchLgQVYSlYZyx15G.jpg' },
    { title: 'Cidade Deus', url: 'https://image.tmdb.org/t/p/w500/gfnXixcGC060QcG6JPxN6AMdVsq.jpg' },
    { title: 'De Volta Acao', url: 'https://image.tmdb.org/t/p/w500/m4gzzzeYRmrwasrBdJmjhBmjS3U.jpg' },
    { title: 'Electric State', url: 'https://image.tmdb.org/t/p/w500/1TZ9Er1xEAKizzKKqYVgJIhNkN2.jpg' },
    { title: 'Castelo Animado', url: 'https://image.tmdb.org/t/p/w500/1hTfaEWktMJPxCk5nZNtK7F86C9.jpg' },
    { title: 'Plankton Filme', url: 'https://image.tmdb.org/t/p/w500/xODFawcWmxx2vn7rCw3KrdZmtmy.jpg' },
    { title: 'Witcher Sereias', url: 'https://image.tmdb.org/t/p/w500/ob2oIUL1gV4pNg7s9oGjNBSI2iF.jpg' },
    { title: 'Totoro', url: 'https://image.tmdb.org/t/p/w500/ub3oHcMlMgjNMdAeeJonMTZ8som.jpg' },

    // Netflix Originals
    { title: 'Black Doves', url: 'https://image.tmdb.org/t/p/w500/dCULGP2LnBL4G2MTMOFHg6ih5sL.jpg' },
    { title: 'Arcane', url: 'https://image.tmdb.org/t/p/w500/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg' },
    { title: 'Outer Banks', url: 'https://image.tmdb.org/t/p/w500/ovDgO2LPfwdVHKVXcBYvjhhvYuT.jpg' },
    { title: 'Cobra Kai', url: 'https://image.tmdb.org/t/p/w500/6GDW4EsgsXlYrL1ASb5eCHQK4er.jpg' },
    { title: 'A Diplomata', url: 'https://image.tmdb.org/t/p/w500/bLJpWKBqQhXQpjnU7BAaT9DLlPr.jpg' },
    { title: 'Emily Paris', url: 'https://image.tmdb.org/t/p/w500/7YxogbMTG9fSUaHjmAdFfURbIED.jpg' },

    // Prime
    { title: 'Reacher', url: 'https://image.tmdb.org/t/p/w500/9thDVqYOrFPIk1yPqF0ooQUD1gB.jpg' },
    { title: 'Citadel Diana', url: 'https://image.tmdb.org/t/p/w500/ai91PDi2AuyI8msSBfxpxj43vpp.jpg' },
    { title: 'The Boys', url: 'https://image.tmdb.org/t/p/w500/stTEycfG9118ZPRvP8HuiRpGReo.jpg' },
    { title: 'Invincible', url: 'https://image.tmdb.org/t/p/w500/yDWJYRAwMNKbIYT8ZB33qy84uzO.jpg' },
    { title: 'Jack Ryan', url: 'https://image.tmdb.org/t/p/w500/z2dJYKbZlPvdOqWqQxPjwmOyhLP.jpg' },
    { title: 'Senhor Aneis', url: 'https://image.tmdb.org/t/p/w500/mYLOqiStMxDK3fYZFirgrMt8z5d.jpg' },
    { title: 'Roda Tempo', url: 'https://image.tmdb.org/t/p/w500/mpgDeLhl8HbhI03XLB7iKO6zEPG.jpg' },
    { title: 'Upload', url: 'https://image.tmdb.org/t/p/w500/7SSMVgRjjUVreBM0JD8ojt1Dv5m.jpg' },
    { title: 'Gen V', url: 'https://image.tmdb.org/t/p/w500/uuot1N5AgZ7xRCKgm4ZCwD34EC8.jpg' },
    { title: 'Cabeca Cuia', url: 'https://image.tmdb.org/t/p/w500/tNpJpRfBFqNQGMQFQgv3LzAFLv.jpg' },
    { title: 'Maxton Hall', url: 'https://image.tmdb.org/t/p/w500/tEdqjFBRyJxwB8wD0mAZJ72kH4n.jpg' },
    { title: 'Jack Reacher', url: 'https://image.tmdb.org/t/p/w500/IfB9hy4JH1eH6HEfIgIGORXi5h.jpg' },
    { title: 'Bullet Train', url: 'https://image.tmdb.org/t/p/w500/j8szC8OPR3XNR2CkwNWVWldP27d.jpg' },
    { title: 'Gray Man', url: 'https://image.tmdb.org/t/p/w500/8cXbitsS6dWQ5gfMTZdorpW5Por.jpg' },
    { title: 'Tomorrow War', url: 'https://image.tmdb.org/t/p/w500/34nDCQZwaEvsy4CFO5hkGRFDCVU.jpg' },
    { title: 'Without Remorse', url: 'https://image.tmdb.org/t/p/w500/rEm96ib0sPiZBADNKBHKBv5bve9.jpg' },
];

let online = 0;
let offline = 0;
const offlineList = [];

function checkImage(item) {
    return new Promise((resolve) => {
        const req = https.request(item.url, { method: 'HEAD', timeout: 8000 }, (res) => {
            if (res.statusCode === 200) {
                online++;
                console.log(`OK ${item.title}`);
            } else {
                offline++;
                offlineList.push({ ...item, status: res.statusCode });
                console.log(`ERRO ${item.title} (${res.statusCode})`);
            }
            resolve();
        });

        req.on('error', (err) => {
            offline++;
            offlineList.push({ ...item, status: 'error' });
            console.log(`ERRO ${item.title} (conexao)`);
            resolve();
        });

        req.on('timeout', () => {
            req.destroy();
            offline++;
            offlineList.push({ ...item, status: 'timeout' });
            console.log(`ERRO ${item.title} (timeout)`);
            resolve();
        });

        req.end();
    });
}

async function testAllImages() {
    console.log('Testando imagens...\n');

    for (const item of imageUrls) {
        await checkImage(item);
    }

    console.log('\n' + '='.repeat(50));
    console.log(`Resultado: ${online} OK, ${offline} com erro`);

    if (offlineList.length > 0) {
        console.log('\nImagens com problema (apenas 404):');
        offlineList.filter(i => i.status === 404).forEach(item => {
            console.log(`  ${item.title}: ${item.url}`);
        });
    }
}

testAllImages();
