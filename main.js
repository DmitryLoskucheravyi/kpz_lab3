import { runAdapter } from './lib/adapter.js';
import { runDecorator } from './lib/decorator.js';
import { runBridge } from './lib/bridge.js';
import { runProxy } from './lib/proxy.js';
import { runComposite } from './lib/composite.js';
import { runFlyweight } from './lib/flyweight.js';
import { runStrategy } from './lib/strategy.js';


export function renderTask(id, title, description) {
    const results = document.getElementById('results');

    const section = document.createElement('div');

    section.className = 'section';

    section.innerHTML = `
        <h2>${id}. ${title}</h2>
        <p>${description}</p>
        <div id="console-${id}" class="console"></div>
    `;

    results.appendChild(section);
}

export function logTo(taskId, message, colorClass = '') {
    const consoleElem = document.getElementById(`console-${taskId}`);

    const span = document.createElement('span');

    span.className = colorClass;

    span.textContent = message + '\n';

    consoleElem.appendChild(span);
}

// =====================
// LAB 3 PATTERNS
// =====================
runAdapter(renderTask, logTo);
runDecorator(renderTask, logTo);
runBridge(renderTask, logTo);
runProxy(renderTask, logTo);
runComposite(renderTask, logTo);
runFlyweight(renderTask, logTo);
runStrategy(renderTask, logTo);