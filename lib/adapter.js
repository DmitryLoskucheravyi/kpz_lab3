export function runAdapter(renderTask, logTo) {

    renderTask(
        1,
        "Адаптер",
        "Адаптація FileWriter до інтерфейсу Logger."
    );

    class Logger {
        Log(msg) {
            logTo(1, `[LOG]: ${msg}`, 'log-green');
        }

        Error(msg) {
            logTo(1, `[ERROR]: ${msg}`, 'log-red');
        }

        Warn(msg) {
            logTo(1, `[WARN]: ${msg}`, 'log-orange');
        }
    }

    class FileWriter {
        Write(text) {
            logTo(1, `(File System) Writing: ${text}`);
        }

        WriteLine(text) {
            logTo(1, `(File System) Writing line: ${text}`);
        }
    }

    class FileLoggerAdapter extends Logger {

        constructor(fileWriter) {
            super();
            this.fileWriter = fileWriter;
        }

        Log(msg) {
            this.fileWriter.WriteLine(`[FILE-LOG]: ${msg}`);
        }

        Error(msg) {
            this.fileWriter.WriteLine(`[FILE-ERROR]: ${msg}`);
        }

        Warn(msg) {
            this.fileWriter.WriteLine(`[FILE-WARN]: ${msg}`);
        }
    }

    const fw = new FileWriter();

    const fileLogger = new FileLoggerAdapter(fw);

    fileLogger.Log("Система запущена");

    fileLogger.Error("Критична помилка запису");
}