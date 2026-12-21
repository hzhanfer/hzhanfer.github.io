import * as Base from '/hzhanfer.github.io/_base/main.js';


const licenseDisplay = document.getElementById('license-display');

const licenseTextResp = await fetch(Base.info['license-file-path']);
const licenseText = await licenseTextResp.text();

const licenseMarkdown = Base.createMarkdown(licenseText);
licenseDisplay.appendChild(licenseMarkdown);
