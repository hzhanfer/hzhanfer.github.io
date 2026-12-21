import * as Base from '/hzhanfer.github.io/_base/main.js';


const copyContactEmail = document.getElementById('copy-contact-email');

copyContactEmail.addEventListener('click', async (e) => {
    await navigator.clipboard.writeText(Base.info['contact-email']);

    e.preventDefault();
});


const navPanel = document.getElementById('nav-panel');
const navPanelOpenBtn = document.getElementById('nav-panel-open-btn');

let navPanelOpen = false;

navPanelOpenBtn.addEventListener('click', () => {
    navPanelOpen = !navPanelOpen;

    navPanel.inert = !navPanelOpen;

    if (navPanelOpen) {
        navPanel.style.left = '0';
    } else {
        navPanel.style.left = '-360px';
    }
});


const mobileMedia = window.matchMedia('(max-width: 768px)');
const desktopMedia = window.matchMedia('(min-width: 1204px)');

function updateNavPanel() {
    navPanel.inert = mobileMedia.matches;
}

mobileMedia.addEventListener('change', updateNavPanel);
desktopMedia.addEventListener('change', updateNavPanel);

updateNavPanel();