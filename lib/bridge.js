export function runBridge(renderTask, logTo) {

    renderTask(
        3,
        "Міст",
        "Відокремлення фігур від способу їх рендерингу."
    );

    class Renderer {
        render(shapeName) {}
    }

    class VectorRenderer extends Renderer {

        render(shape) {
            logTo(3, `Drawing ${shape} as vectors`);
        }
    }

    class RasterRenderer extends Renderer {

        render(shape) {
            logTo(3, `Drawing ${shape} as pixels`);
        }
    }

    class Shape {

        constructor(renderer) {
            this.renderer = renderer;
        }

        draw() {}
    }

    class Circle extends Shape {

        draw() {
            this.renderer.render("Circle");
        }
    }

    const vectorCircle = new Circle(
        new VectorRenderer()
    );

    const rasterCircle = new Circle(
        new RasterRenderer()
    );

    vectorCircle.draw();

    rasterCircle.draw();
}