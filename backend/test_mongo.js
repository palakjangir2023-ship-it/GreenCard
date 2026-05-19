import net from 'net';

const client = new net.Socket();
client.setTimeout(2000);

client.connect(27017, '127.0.0.1', () => {
    console.log('CONNECTED TO 127.0.0.1:27017');
    client.destroy();
});

client.on('error', (err) => {
    console.log('ERROR 127.0.0.1:27017: ' + err.message);
    client.destroy();
});

client.on('timeout', () => {
    console.log('TIMEOUT 127.0.0.1:27017');
    client.destroy();
});

const client2 = new net.Socket();
client2.setTimeout(2000);

client2.connect(27017, 'localhost', () => {
    console.log('CONNECTED TO localhost:27017');
    client2.destroy();
});

client2.on('error', (err) => {
    console.log('ERROR localhost:27017: ' + err.message);
    client2.destroy();
});

client2.on('timeout', () => {
    console.log('TIMEOUT localhost:27017');
    client2.destroy();
});
