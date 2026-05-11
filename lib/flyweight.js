export function runFlyweight(renderTask, logTo) {

    renderTask(
        6,
        "Легковаговик",
        "Оптимізація пам'яті для тексту книги."
    );

    class FlyweightFactory {

        constructor() {
            this.types = {};
        }

        getType(tag, display, closing) {

            const key =
                `${tag}-${display}-${closing}`;

            if (!this.types[key]) {

                this.types[key] = {
                    tag,
                    display,
                    closing
                };
            }

            return this.types[key];
        }
    }

    class OptimizedElement {

        constructor(type, text) {
            this.type = type;
            this.text = text;
        }
    }

    const factory =
        new FlyweightFactory();

    const bookLines = [
        "The Great Gatsby",
        "Short line",
        " Indented line",
        "Normal paragraph text that is longer than twenty symbols."
    ];

    const nodes = [];

    bookLines.forEach((line, index) => {

        let type;

        if (index === 0) {

            type =
                factory.getType(
                    'h1',
                    'block',
                    'double'
                );

        } else if (line.length < 20) {

            type =
                factory.getType(
                    'h2',
                    'block',
                    'double'
                );

        } else if (line.startsWith(' ')) {

            type =
                factory.getType(
                    'blockquote',
                    'block',
                    'double'
                );

        } else {

            type =
                factory.getType(
                    'p',
                    'block',
                    'double'
                );
        }

        nodes.push(
            new OptimizedElement(type, line)
        );
    });

    logTo(
        6,
        `Created ${nodes.length} nodes.`
    );

    logTo(
        6,
        `Unique types in memory: ${Object.keys(factory.types).length}`
    );

    nodes.forEach(node => {

        logTo(
            6,
            `<${node.type.tag}>${node.text}</${node.type.tag}>`
        );
    });
}