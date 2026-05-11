export function runDecorator(renderTask, logTo) {

    renderTask(
        2,
        "Декоратор",
        "RPG герої з динамічним інвентарем."
    );

    class Hero {

        constructor(name) {
            this.name = name;
            this.stats = 10;
        }

        getInfo() {
            return `${this.name} (Сила: ${this.stats})`;
        }
    }

    class Warrior extends Hero {

        constructor() {
            super("Воїн");
            this.stats = 20;
        }
    }

    class InventoryDecorator extends Hero {

        constructor(hero) {
            super();
            this.hero = hero;
        }

        getInfo() {
            return this.hero.getInfo();
        }
    }

    class SwordDecorator extends InventoryDecorator {

        getInfo() {
            return this.hero.getInfo() + " + Меч (+5)";
        }
    }

    class ArmorDecorator extends InventoryDecorator {

        getInfo() {
            return this.hero.getInfo() + " + Броня (+10)";
        }
    }

    let warrior = new Warrior();

    warrior = new SwordDecorator(warrior);

    warrior = new ArmorDecorator(warrior);

    logTo(2, warrior.getInfo());
}