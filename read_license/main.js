import * as Base from '/_base/main.js';


const licenseDisplay = document.getElementById('license-display');

fetch(Base.info['license-file-path'])
    .then(r => r.text())
    .then(d => {
        licenseDisplay.innerHTML = '';
        Base.parseMarkdown(licenseDisplay, d);
    })
    .catch(error => {
        console.error(error);
    });