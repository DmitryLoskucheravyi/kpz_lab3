export function runComposite(renderTask, logTo) {

    renderTask(
        5,
        "Компонувальник",
        "Власна LightHTML структура."
    );

    class LightNode {

        get outerHTML() {}

        get innerHTML() {}
    }

    class LightTextNode extends LightNode {

        constructor(text) {
            super();
            this.text = text;
        }

        get outerHTML() {
            return this.text;
        }

        get innerHTML() {
            return this.text;
        }
    }

    class LightElementNode extends LightNode {

        constructor(
            tag,
            display,
            closing,
            classes = []
        ) {
            super();

            this.tag = tag;

            this.display = display;

            this.closing = closing;

            this.classes = classes;

            this.children = [];
        }

        addChild(node) {
            this.children.push(node);
        }

        get innerHTML() {

            return this.children
                .map(c => c.outerHTML)
                .join('');
        }

        get outerHTML() {

            const classAttr =
                this.classes.length
                    ? ` class="${this.classes.join(' ')}"`
                    : '';

            if (this.closing === 'single') {

                return `<${this.tag}${classAttr} />`;
            }

            return `
<${this.tag}${classAttr}>
${this.innerHTML}
</${this.tag}>
`;
        }
    }

    const table =
        new LightElementNode(
            'table',
            'block',
            'double',
            ['my-table']
        );

    const tr =
        new LightElementNode(
            'tr',
            'block',
            'double'
        );

    const td =
        new LightElementNode(
            'td',
            'inline',
            'double'
        );

    td.addChild(
        new LightTextNode('Hello World')
    );

    tr.addChild(td);

    table.addChild(tr);

    logTo(5, "Generated HTML:");

    logTo(5, table.outerHTML);
}