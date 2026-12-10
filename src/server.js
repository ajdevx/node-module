import net from 'net';

export function createServer(onData) {
    const server = net.createServer((socket) => {
        //A client has connected
        socket.on("data",(chunks)=>{
            onData(socket,chunks);
        })

        //A clinet ends its connectin
        socket.on("end",()=>{
            console.log("client disconnected");
        })

        //Error
        socket.on("error", (error)=>{
            console.error("Socket error:", error.message);
        })

        
    })
    return server;
}