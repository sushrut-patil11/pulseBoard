import {io, Socket} from 'socket.io-client'

let socket:Socket | null=null;

export const connectSocket=(token:string):Socket =>{
    if(socket ?.connected) return socket;

    socket=io(import.meta.env.VITE_SOCKET_URL,{
        auth:{token},
        transports:['WebSockets','polling'],
    });

    return socket;
}

export const disconnectSocket=():void=>{
    if(socket){
        socket.disconnect();
        socket=null;
    }
};

export const getSocket=():Socket | null=>socket;