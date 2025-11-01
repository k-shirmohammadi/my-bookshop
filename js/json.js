/* --------------------------------------------------------
   json.js
   Author: Kiyarash Shirmohammadi

   To prepare and send validated payment data to the server 
   using the Fetch API and handle success or failure responses.
   Also, to store relevant data in localStorage for post-payment use.
-------------------------------------------------------- */



/* --------------------------------------------------------
   Section: Payment Submission Logic
   To construct and send payment data as a JSON object,
   then handle the server's response and manage local storage.
-------------------------------------------------------- */

// general function to send validated payment data as JSON to the server
function sendPaymentJSON(cardNumber, expMonth, expYear, securityCode) {
    // to create a JavaScript object containing the required payment fields
    const paymentData = {
        master_card: parseInt(cardNumber, 10),
        exp_year   : expYear,
        exp_month  : expMonth,
        cvv_code   : securityCode
    };

    // to send the JSON data to the server using the Fetch API (fetch(): MDN Docs 2024)
    fetch('https://mudfoot.doc.stu.mmu.ac.uk/node/api/creditcard', {
        method : 'POST', // to set the HTTP request method to POST
        headers: { 'Content-Type': 'application/json' }, // to set the correct request header for JSON
        body   : JSON.stringify(paymentData) // to convert the JavaScript object into a JSON string (JSON.stringify: MDN Docs 2024)
    })

    // to handle the server response and check for a successful HTTP status
    .then((response) => {
        // to check if the server responded with a success status code (response.ok: MDN Docs 2024)
        if (!response.ok) {
            throw new Error('Payment failed. Please check your card details and try again.');
        }
        return response.json(); // to parse the server's JSON response (response.json(): MDN Docs 2024)
    })

    // to process the parsed JSON data returned from the server
    .then((data) => {
        // to show the success message received from the server
        alert(data.message);

        // to store the last 4 digits of the card number in local storage (Window.localStorage: MDN Docs 2024)
        const lastFour = cardNumber.slice(-4);
        localStorage.setItem('lastFourDigits', lastFour);
        
        // to store the detected card type based on the starting digit in local storage (startsWith(): MDN Docs 2024) & (Window.localStorage: MDN Docs 2024)
        if (cardNumber.startsWith('5')) {
            localStorage.setItem('cardType', 'MasterCard');
        } else if (cardNumber.startsWith('4')) {
            localStorage.setItem('cardType', 'Visa');
        } else if (cardNumber.startsWith('3')) {
            localStorage.setItem('cardType', 'American Express');
        } else if (cardNumber.startsWith('6')) {
            localStorage.setItem('cardType', 'Discover');
        }

        // to redirect the user to success.html after a successful payment
        window.location.href = 'success.html';
    })

    // to handle any errors thrown during the fetch process
    .catch((error) => {
        // to display the error message if the fetch operation is unsuccessful
        alert(error.message);
    });
}



/* ----------------------------------------------------
   Bibliography (Harvard style)
   ----------------------------------------------------
   MDN Web Docs (2024) ‘fetch()’. Available at:
   https://developer.mozilla.org/en-US/docs/Web/API/fetch (Accessed: 27 April 2025).

   MDN Web Docs (2024) ‘JSON.stringify()’. Available at:
   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/JSON/stringify (Accessed: 27 April 2025).

   MDN Web Docs (2024) ‘Response.ok’. Available at:
   https://developer.mozilla.org/en-US/docs/Web/API/Response/ok (Accessed: 27 April 2025).

   MDN Web Docs (2024) ‘Response.json()’. Available at:
   https://developer.mozilla.org/en-US/docs/Web/API/Response/json (Accessed: 27 April 2025).

   MDN Web Docs (2024) ‘Window.localStorage’. Available at:
   https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage (Accessed: 27 April 2025).

   MDN Web Docs (2024) ‘String.prototype.startsWith()’. Available at: 
   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/startsWith (Accessed: 27 April 2025).
*/