//callback

function placeOrder(order, callback) {
    console.log(`Placing order for ${order}...`);
    setTimeout(() => {
        console.log(`Order for ${order} has been placed.`);
        callback();
    }, 2000);
    console.log('Order placement initiated...');
}

function processPayment(callback) {
    console.log('Processing payment...');
    setTimeout(() => {
        console.log('Payment has been processed.');
        callback();
    }, 2000);
    console.log('Payment processing initiated...');
}

function shipOrder(callback) {
    console.log('Shipping order...');
    setTimeout(() => {
        console.log('Order has been shipped.');
        callback();
        console.log('Shipping initiated...');
    }, 2000);
}

placeOrder('Laptop', () => {
    processPayment(() => {
        shipOrder(() => {
            console.log('Order process completed successfully.');
        });
    });
});
