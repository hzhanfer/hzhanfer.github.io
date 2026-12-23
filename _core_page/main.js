import * as Base from '/_base/main.js';


const copyContactEmail = document.getElementById('copy-contact-email');

copyContactEmail.addEventListener('click', async (e) => {
    await navigator.clipboard.writeText(Base.info['contact-email']);

    e.preventDefault();
});


const topBar = document.getElementById('top-bar');
const mainContent = document.getElementById('main-content');

const navPanel = document.getElementById('nav-panel');
const navPanelOpenBtn = document.getElementById('nav-panel-open-btn');
const navPanelCloseBtn = document.getElementById('nav-panel-close-btn');

let navPanelOpen = false;

function navPanelToggle() {
    navPanelOpen = !navPanelOpen;

    navPanel.inert = !navPanelOpen;
    topBar.inert = navPanelOpen;
    mainContent.inert = navPanelOpen;

    if (navPanelOpen) {
        navPanel.style.left = '0';
    } else {
        navPanel.style.left = '-100%';
    }
}

navPanelOpenBtn.addEventListener('click', navPanelToggle);
navPanelCloseBtn.addEventListener('click',navPanelToggle);


const mobileMedia = window.matchMedia('(max-width: 768px)');
const desktopMedia = window.matchMedia('(min-width: 1204px)');

function updateNavPanel() {
    navPanel.inert = mobileMedia.matches;
}

mobileMedia.addEventListener('change', updateNavPanel);
desktopMedia.addEventListener('change', updateNavPanel);

updateNavPanel();