import { createServer } from "./server.js";
import { createParser } from "./http/parser.js";
import { sendResponse } from "./response.js";
import { createRouter } from "./router.js";

export function createApp() {
    const parsers = new WeakMap();
    const router = createRouter();

    const app = {
        listen(port, callback) {
            const server = createServer((socket, chunk) => {
                let parser;

                if (parsers.has(socket)) {
                    parser = parsers.get(socket);
                } else {
                    parser = createParser();
                    parsers.set(socket, parser);
                }

                const requests = parser(chunk);

                for (const request of requests) {
                    const matchedRoute = router.findRoute(
                        request.method,
                        request.url
                    );

                    // Route not found
                    if (!matchedRoute) {
                        sendResponse(socket, "404 Not Found");
                        continue;
                    }

                    // Response object
                    const res = {
                        send(body) {
                            sendResponse(socket, body);
                        }
                    };

                    // Execute the registered route handler
                    matchedRoute.handler(request, res);
                }
            });

            server.listen(port, callback);
        },

        get(path, handler) {
            router.addRoute("GET", path, handler);
        }
    };

    return app;
}