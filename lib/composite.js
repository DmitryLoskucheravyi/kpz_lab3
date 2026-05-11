export function runComposite(renderTask, logTo) {

    renderTask(
        5,
        "Компонувальник + Observer",
        "Власна LightHTML структура з подіями."
    );

    // =========================
    // BASE NODE (OBSERVER)
    // =========================
    class LightNode {
        constructor() {
            this.events = {};
        }

        on(event, callback) {
            if (!this.events[event]) {
                this.events[event] = [];
            }
            this.events[event].push(callback);
        }

        off(event, callback) {
            if (!this.events[event]) return;

            this.events[event] =
                this.events[event].filter(cb => cb !== callback);
        }

        emit(event, data) {
            if (!this.events[event]) return;

            this.events[event].forEach(cb => cb(data));
        }
    }

    // =========================
    // TEXT NODE
    // =========================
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

    // =========================
    // ELEMENT NODE (COMPOSITE + OBSERVER)
    // =========================
    class LightElementNode extends LightNode {

        constructor(tag, classes = []) {
            super();

            this.tag = tag;
            this.classes = classes;
            this.children = [];
        }

        addChild(node) {
            this.children.push(node);
        }

        get innerHTML() {
            return this.children
                .map(c => c.outerHTML)
                .join("");
        }

        get outerHTML() {
            const classAttr =
                this.classes.length
                    ? ` class="${this.classes.join(" ")}"`
                    : "";

            return `<${this.tag}${classAttr}>${this.innerHTML}</${this.tag}>`;
        }

        // 🔔 SIMULATED DOM EVENT
        trigger(event) {

            const payload = {
                tag: this.tag,
                html: this.outerHTML
            };

            // event on self
            this.emit(event, payload);

            // optional: propagate to children (mini bubbling)
            this.children.forEach(child => {
                if (child.emit) {
                    child.emit(event, payload);
                }
            });
        }
    }

    // =========================
    // BUILD TREE
    // =========================
    const table = new LightElementNode("table", ["my-table"]);
    const tr = new LightElementNode("tr");
    const td = new LightElementNode("td");

    td.addChild(new LightTextNode("Hello World"));
    tr.addChild(td);
    table.addChild(tr);

    // =========================
    // DEMO EVENTS
    // =========================
    table.on("click", (data) => {
        logTo(5, "CLICK EVENT:");
        logTo(5, data.html);
    });

    table.on("mouseover", () => {
        logTo(5, "MOUSE OVER TABLE");
    });

    // =========================
    // OUTPUT
    // =========================
    logTo(5, "Generated HTML:");
    logTo(5, table.outerHTML);

    // simulate events
    table.trigger("mouseover");
    table.trigger("click");
}