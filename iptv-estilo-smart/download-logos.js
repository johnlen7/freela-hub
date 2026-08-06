const https = require('https');
const fs = require('fs');
const path = require('path');

const brands = [
    { name: 'brand-disney.png', url: 'https://prod-ripcut-delivery.disney-plus.net/v1/variant/disney/FFA0BEBAC1406D88929497501C84019EBBA005933C9628873713D8B052DD27EE/scale?width=400&aspectRatio=1.78&format=png' },
    { name: 'brand-pixar.png', url: 'https://prod-ripcut-delivery.disney-plus.net/v1/variant/disney/7F4E1A299763030A0A8527227AD2812C049CE3E0D853209943B4E470FB573883/scale?width=400&aspectRatio=1.78&format=png' },
    { name: 'brand-marvel.png', url: 'https://prod-ripcut-delivery.disney-plus.net/v1/variant/disney/C90088DCAB7EA558159C0A79E4839D46B5302B5521BAB1F76D2E807D9E2C6D9A/scale?width=400&aspectRatio=1.78&format=png' },
    { name: 'brand-starwars.png', url: 'https://prod-ripcut-delivery.disney-plus.net/v1/variant/disney/5A9416D67D42FA7405E3589D3DBAB76685B9C56A073AB58631B3959AC9171C1D/scale?width=400&aspectRatio=1.78&format=png' },
    { name: 'brand-natgeo.png', url: 'https://prod-ripcut-delivery.disney-plus.net/v1/variant/disney/2F227C94828135804369B604DF502D642CD85A65D68B426C1ED4064D3F01C3BD/scale?width=400&aspectRatio=1.78&format=png' }
];

const destDir = path.join(__dirname, 'logos');

if (!fs.existsSync(destDir)) {
    fs.mkdirSync(destDir);
}

brands.forEach(brand => {
    const file = fs.createWriteStream(path.join(destDir, brand.name));
    https.get(brand.url, function (response) {
        response.pipe(file);
        file.on('finish', function () {
            file.close(() => console.log('Downloaded ' + brand.name));
        });
    }).on('error', function (err) {
        fs.unlink(path.join(destDir, brand.name));
        console.error('Error downloading ' + brand.name + ': ' + err.message);
    });
});
