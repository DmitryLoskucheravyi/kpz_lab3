export function runProxy(renderTask, logTo) {

    renderTask(
        4,
        "Проксі",
        "Логування та обмеження доступу до файлів."
    );

    class SmartTextReader {

        read(filename) {

            const content =
                "Line1\nLine2\nHello World";

            return content
                .split('\n')
                .map(line => line.split(''));
        }
    }

    class SmartTextChecker {

        constructor(reader) {
            this.reader = reader;
        }

        read(file) {

            logTo(4, `Opening ${file}...`);

            const result = this.reader.read(file);

            logTo(
                4,
                `Read success. Lines: ${result.length}`
            );

            return result;
        }
    }

    class SmartTextReaderLocker {

        constructor(reader, regex) {
            this.reader = reader;
            this.regex = regex;
        }

        read(file) {

            if (this.regex.test(file)) {

                logTo(
                    4,
                    `Access denied to: ${file}`,
                    'log-red'
                );

                return null;
            }

            return this.reader.read(file);
        }
    }

    const reader = new SmartTextReader();

    const checker = new SmartTextChecker(reader);

    const locker =
        new SmartTextReaderLocker(
            checker,
            /secret/i
        );

    locker.read("public.txt");

    locker.read("secret_data.txt");
}