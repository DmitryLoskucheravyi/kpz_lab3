export function runStrategy(renderTask, logTo) {

    renderTask(
        7,
        "Стратегія",
        "Завантаження зображень з файлу або мережі."
    );

    // =========================
    // STRATEGY INTERFACE
    // =========================
    class ImageLoadingStrategy {
        load(src) {}
    }

    // =========================
    // FILE STRATEGY
    // =========================
    class FileImageLoadingStrategy
        extends ImageLoadingStrategy {

        load(src) {
            logTo(7, "Loading image from file system:");
            logTo(7, src);
        }
    }

    // =========================
    // NETWORK STRATEGY
    // =========================
    class NetworkImageLoadingStrategy
        extends ImageLoadingStrategy {

        load(src) {
            logTo(7, "Loading image from network:");
            logTo(7, src);
        }
    }

    // =========================
    // IMAGE NODE
    // =========================
    class ImageNode {

        constructor(href, strategy) {
            this.href = href;
            this.strategy = strategy;
        }

        render() {
            this.strategy.load(this.href);
        }
    }

    // =========================
    // DEMO
    // =========================

    const localImage = new ImageNode(
        "assets/cat.png",
        new FileImageLoadingStrategy()
    );

    const networkImage = new ImageNode(
        "https://picsum.photos/200",
        new NetworkImageLoadingStrategy()
    );

    localImage.render();

    logTo(7, "");

    networkImage.render();
}