const infoResp = await fetch('/info.json');
export const info = await infoResp.json();


const versionTexts = document.getElementsByClassName('version');

for (let i = 0; i < versionTexts.length; i++) {
    versionTexts[i].textContent = info.version;
}


const toast = document.createElement('div');
toast.id = 'toast';
document.body.appendChild(toast);

const toastTargets = document.querySelectorAll('[data-toast]');

let activeTarget = null;
let activeMode = null;

const OFFSET = 15;

for (const t of toastTargets) {
    if (t.hasAttribute('data-toast-clicked')) {
        t.addEventListener('click', event => {
            const isMobile = event.pointerType === 'touch';

            toastShow(t, 'clicked', isMobile ? null : event);

            if (isMobile) {
                toastPositionElement(t);
            }
        });
    }

    t.addEventListener('pointerenter', event => {
        if (event.pointerType === 'mouse') {
            toastShow(t, 'pointer', event);
        } else if (event.pointerType === 'touch') {
            toastShow(t, 'pointer');
            toastPositionElement(t);
        }
    });

    t.addEventListener('pointerleave', event => {
        if (event.pointerType === 'mouse') {
            toastHide();
        }
    });

    t.addEventListener('focus', () => {
        toastShow(t, 'focus');
    });

    t.addEventListener('blur', () => {
        toastHide();
    });
}

document.addEventListener('pointerdown', event => {
    if (!activeTarget || event.pointerType !== 'touch') return;

    if (!activeTarget.contains(event.target)) {
        toastHide();
    }
});

document.addEventListener('pointermove', event => {
    if (activeMode === 'pointer' && event.pointerType === 'mouse') {
        toastPosition(event.clientX, event.clientY);
    }
});

function toastShow(t, mode, event = null) {
    activeTarget = t;
    activeMode = mode;

    toast.textContent = mode === 'clicked'
        ? t.getAttribute('data-toast-clicked')
        : t.getAttribute('data-toast');

    toast.style.opacity = '1';

    if (mode === 'focus' || !event) {
        toastPositionElement(t);
    } else {
        toastPosition(event.clientX, event.clientY);
    }
}

function toastHide() {
    activeTarget = null;
    activeMode = null;
    toast.style.opacity = '0';
}

function toastPosition(x, y) {
    const rect = toast.getBoundingClientRect();

    const left = Math.min(
        x + OFFSET,
        window.innerWidth - rect.width - OFFSET
    );

    const top = Math.min(
        y + OFFSET,
        window.innerHeight - rect.height - OFFSET
    );

    toast.style.left = `${Math.max(OFFSET, left)}px`;
    toast.style.top = `${Math.max(OFFSET, top)}px`;

    toast.style.right = 'auto';
    toast.style.bottom = 'auto';
}

function toastPositionElement(t) {
    const rect = t.getBoundingClientRect();

    toastPosition(
        rect.right,
        rect.top
    );
}


if (info["website-status"]["under-maintenance"] &&
    !(sessionStorage.getItem("clicked-enter") &&
    info["website-status"]["allow-access"]))
{
    const webStatusMsg = document.createElement('div');
    webStatusMsg.id = 'web-status-msg';

    webStatusMsg.innerHTML = `
        <div id="web-status-msg-inner">
            <h1>${info["website-status"]["status-message"].title}</h1>
            <p>${info["website-status"]["status-message"].message}</p>
            <div class="flex-row" style="gap:10px">
                <button id="web-status-msg-enter-btn">Enter website?</button>
                <button id="web-status-msg-exit-btn">Go back?</button>
            </div>
        </div>
    `;

    document.body.appendChild(webStatusMsg);

    const enterBtn = document.getElementById('web-status-msg-enter-btn');
    const exitBtn = document.getElementById('web-status-msg-exit-btn');

    const allowAccess = info["website-status"]["allow-access"];

    enterBtn.disabled = !allowAccess;
    exitBtn.disabled = !allowAccess;

    enterBtn.addEventListener('click', () => {
        webStatusMsg.style.display = 'none';
        sessionStorage.setItem("clicked-enter", "true");
    });

    exitBtn.addEventListener('click', () => {
        window.history.back();
    });
}

function parseInline(root, text, parent) {
    const pattern = /(\*\*\*|___)(.+?)\1|(\*\*|__)(.+?)\3|(\*|_)(.+?)\5|~~(.+?)~~|`([^`]+)`|\[([^\]]+)\]\(([^)\s]+)\)/g;

    let last = 0;
    let match;

    while ((match = pattern.exec(text)) !== null) {
        if (match.index > last) {
            parent.appendChild(
                document.createTextNode(text.slice(last, match.index))
            );
        }

        let element;

        if (match[1]) {
            element = document.createElement('strong');
            const em = document.createElement('em');
            em.textContent = match[2];
            element.appendChild(em);

        } else if (match[3]) {
            element = document.createElement('strong');
            element.textContent = match[4];

        } else if (match[5]) {
            element = document.createElement('em');
            element.textContent = match[6];

        } else if (match[7]) {
            element = document.createElement('del');
            element.textContent = match[7];

        } else if (match[8]) {
            element = document.createElement('code');
            element.textContent = match[8];

        } else if (match[9]) {
            element = document.createElement('a');
            element.textContent = match[9];
            element.href = match[10];
            if (match[10][0] != '/' && match[10][0] != '.') {
                element.target = '_blank';
                element.rel = 'noopener noreferrer';
            }
        }

        parent.appendChild(element);
        last = pattern.lastIndex;
    }

    if (last < text.length) {
        parent.appendChild(
            document.createTextNode(text.slice(last))
        );
    }
}

function flushList(root, list) {
    if (!list) return null;

    root.appendChild(list);
    return null;
}

function processLine(root, line, list) {
    // empty line
    if (!line.trim()) {
        list = flushList(root, list);
        root.appendChild(document.createElement('br'));
        return list;
    }

    // horizontal line
    if (/^\s*---+\s*$/.test(line)) {
        list = flushList(root, list);

        const hr = document.createElement('div');
        hr.className = 'horiz-line';
        root.appendChild(hr);
        return list;
    }

    // heading
    const heading = line.match(/^(#{1,6})[ \t]+(.*)$/);

    if (heading) {
        list = flushList(root, list);

        const h = document.createElement(`h${heading[1].length}`);
        parseInline(root, heading[2].trim(), h);
        root.appendChild(h);
        return list;
    }

    // unordered list
    const item = line.match(/^[ \t]*[*+-][ \t]+(.*)$/);

    if (item) {
        if (!list) {
            list = document.createElement('ul');
        }

        const li = document.createElement('li');
        parseInline(root, item[1].trim(), li);
        list.appendChild(li);

        return list;
    }

    // ordinary paragraph
    list = flushList(root, list);

    const p = document.createElement('p');
    parseInline(root, line, p);
    root.appendChild(p);

    return list;
}

export function parseMarkdown(root, str) {
    let list = null;
    root.classList.add('markdown');

    for (const line of str.split(/\r\n|\n|\r/)) {
        list = processLine(root, line, list);
    }

    flushList(root, list);
}