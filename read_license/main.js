import * as Base from '/_base/main.js';


const licenseDisplay = document.getElementById('license-display');

const params = new URLSearchParams(window.location.search);

if (params.has('char')) {
    fetch(Base.info['license-for-chars-url'])
        .then(r => r.text())
        .then(d => {
            licenseDisplay.innerHTML = '';
            Base.parseMarkdown(licenseDisplay, d);
        })
        .catch(error => {
            console.error(error);
        });

    document.title = 'Hanfer\'s Works - Character LICENSE';
} else {
    fetch(Base.info['license-file-path'])
        .then(r => r.text())
        .then(d => {
            licenseDisplay.innerHTML = '';
            Base.parseMarkdown(licenseDisplay, d);
        })
        .catch(error => {
            console.error(error);
        });
}