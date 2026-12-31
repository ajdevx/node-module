
import { createServer } from "./server.js";
import { createParser } from "./http/parser.js";
import { sendResponse }  from "./response.js";

// TODO 1: Create and export the main application function.

export function createApp() {
    const parsers = new WeakMap();
        
        const server = createServer((socket,chunk)=>{
               let parser;
                if(parsers.has(socket)){
                    parser = parsers.get(socket);
                }else{
                        parser = createParser();
                        parsers.set(socket, parser);
                }

               const requests = parser(chunk);

                for (const request of requests) {
                    console.log(request);
                    sendResponse(socket,"hellow from server");
                }
        });

        return server;


}
