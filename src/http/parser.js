
// Creates a separate parser for each client connection.
export function createParser() {
    let buffer = Buffer.alloc(0);

    // Processes incoming TCP chunks.
    function parse(chunk) {
        // Accumulate incoming data.
        buffer = Buffer.concat([buffer, chunk]);

        // Find the end of HTTP headers.
        let boundry = buffer.indexOf("\r\n\r\n");

        if (boundry === -1) {
            return null;
        }

        // Extract and convert headers into a string.
        const headerBuffer = buffer.subarray(0, boundry);
        const header = headerBuffer.toString("utf8");

        let lines = header.split("\r\n");
        const requestLine = lines[0];
        const requestLineParts = requestLine.split(" ");

        // Extract request-line details.
        const method = requestLineParts[0];
        const url = requestLineParts[1];
        const httpVersion = requestLineParts[2];

        // Parse HTTP headers.
        let headerObject = {};

        for (let i = 1; i < lines.length; i++) {
            let element = lines[i];
            let splitIndex = element.indexOf(":");
            let key = element.slice(0, splitIndex).trim().toLocaleLowerCase();
            let value = element.slice(splitIndex + 1).trim();

            headerObject[key] = value;
        }

        // Determine expected body length.
        let contentLength;

        if (Object.hasOwn(headerObject, "content-length")) {
            contentLength = Number(headerObject["content-length"]);
        } else {
            contentLength = 0;
        }

        // Check whether the complete body has arrived.
        let bodyStartIndex = boundry + 4;
        let availableBodyLength = buffer.length - bodyStartIndex;

        if (availableBodyLength < contentLength) return null;

        // Extract the request body.
        const bodyBuffer = buffer.subarray(
            bodyStartIndex,
            bodyStartIndex + contentLength
        );

        // Build the parsed request.
        const request = {
            method,
            url,
            httpVersion,
            headers:headerObject,
            body:bodyBuffer
        };

        //Removing request from buffer
        buffer = buffer.subarray(bodyStartIndex + contentLength);

        return request;
    }

    return parse;
}
