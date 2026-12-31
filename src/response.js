
export function sendResponse(socket, body) {
    const statusLine = "HTTP/1.1 200 OK";

    const headers = {
        "Content-Type": "text/plain",
        "Content-Length": Buffer.byteLength(body),
        "Connection": "close"
    };

    const headerLines = Object.entries(headers)
        .map((values) => {
            const key = values[0];
            const value = values[1];

            return `${key}: ${value}`;
        });

    const formattedHeaders = headerLines.join("\r\n");
    
    const response = statusLine + "\r\n" + formattedHeaders + "\r\n\r\n" + body;
    socket.end(response); // sending response and closing the connection 
}
