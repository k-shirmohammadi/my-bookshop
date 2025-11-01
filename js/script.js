/* --------------------------------------------------------
   script.js
   Author: Kiyarash Shirmohammadi

   To initialise interactive page behaviour after DOM load:
   - to toggle the navigation menu via event binding
   - to retrieve and display stored card details
   - to dynamically populate expiry fields
   - to validate form inputs and submit data
-------------------------------------------------------- */



/* -----------------------------------------------
   Section: DOM-Loaded Behaviour
   To initialise all page interactions after the DOM is fully loaded
----------------------------------------------- */

// to bind a click event handler that toggles the navigation menu visibility
document.addEventListener('DOMContentLoaded', () => { // to ensure all DOM elements are available before attaching event listeners

    // to retrieve the navigation toggle and bar elements from the DOM using getElementById
    const menuToggle = document.getElementById('menuToggle');
    const navigationBar = document.getElementById('navigationBar');

    // to ensure both elements exist before attempting to bind the event listener
    if (menuToggle && navigationBar) {
        menuToggle.addEventListener('click', () => {
            navigationBar.classList.toggle('show'); // to toggle show class (toggle(): MDN Docs (2024))
        });
    }

    /* -----------------------------------------------
       Section: Payment Summary Display (Success Page)
       To retrieve and display masked card info from localStorage
    ----------------------------------------------- */

    // to display last four digits on success page
    const lastFourDigits = localStorage.getItem('lastFourDigits'); // to retrieve the last four digits of the card number from localStorage (localStorage API: MDN Docs (2024))
    // to retrieve the DOM element where the last four digits will be displayed
    const lastFourParagraph = document.getElementById('lastFourDigits');

    // to ensure the card data exists and the display element is available before inserting content
    if (lastFourDigits && lastFourParagraph) {
        // to insert the masked card number into the selected element using innerHTML
        lastFourParagraph.innerHTML = `<strong>Your credit card number ends in **** **** **** ${lastFourDigits}</strong>`;
        localStorage.removeItem('lastFourDigits'); // to remove the lastFourDigits item from localStorage after displaying it (localStorage API: MDN Docs (2024))
    }

    /* -------------------------------------------------
       Section: Card Logo Display
       To display the correct logo based on cardType value
    ------------------------------------------------- */

    // to show only correct card logo on success page
    const cardType = localStorage.getItem('cardType'); // to retrieve the selected card type from localStorage for conditional display (localStorage API: MDN Docs (2024))

    if (cardType) {
        const allLogos = document.querySelectorAll('#cardLogo img'); // to select all card logo images from the DOM using querySelectorAll (MDN Docs, 2024)

        allLogos.forEach((img) => {
            img.style.display = 'none'; // to hide all card logos by setting their display property to 'none' (Element.style: MDN Docs, 2024)
        });

        // to select the image whose alt text matches the stored card type
        const selectedLogo = document.querySelector(`#cardLogo img[alt*="${cardType}"]`);
        if (selectedLogo) {
            selectedLogo.style.display = 'inline'; // to reveal only the card logo whose alt text contains the stored card type (Element.style: MDN Docs, 2024)
        }

        localStorage.removeItem('cardType'); // to remove cardType after using it (localStorage API: MDN Docs (2024))
    }

    /* -----------------------------------------------
       Section: Expiry Date Population
       To populate expiry dropdowns with month and year values
    ----------------------------------------------- */

    // to retrieve the expiry month <select> element from the DOM
    const expMonthSelect = document.getElementById('expMonth');
    // to retrieve the expiry year <select> element from the DOM
    const expYearSelect = document.getElementById('expYear');

    // to check if both expiry <select> elements are present in the DOM
    if (expMonthSelect && expYearSelect) {
        // to generate and append <option> elements for months 01 to 12
        for (let month = 1; month <= 12; month++) {
            const option = document.createElement('option');
            option.value = month;
            option.textContent = month.toString().padStart(2, '0'); // to format single-digit month values as two-digit strings using padStart (MDN Docs, 2024)
            expMonthSelect.appendChild(option);
        }

        // to retrieve the current year using the Date object (MDN Docs, 2024)
        const currentYear = new Date().getFullYear(); 

        // to generate and append <option> elements for the next 10 years
        for (let year = currentYear; year <= currentYear + 10; year++) {
            const option = document.createElement('option');
            option.value = year;
            option.textContent = year;
            expYearSelect.appendChild(option);
        }
    }

    /* -----------------------------------------------
       Section: Form Validation
       To validate user input and trigger payment data submission
    ----------------------------------------------- */

    // to initialise form validation section and bind a submit event handler for validating inputs
    const paymentForm = document.querySelector('form'); 

    // to ensure the form element exists before registering a submit event listener
    if (paymentForm) {
        paymentForm.addEventListener('submit', (event) => {
            event.preventDefault(); // to prevent the browser from submitting the form before validation completes

            // to retrieve and trim the entered card number from the input field
            const cardNumber = document.getElementById('cardNumber').value.trim();
            // to retrieve and parse the selected expiry month as an integer
            const expMonth = parseInt(document.getElementById('expMonth').value, 10);
            // to retrieve and parse the selected expiry year as an integer
            const expYear = parseInt(document.getElementById('expYear').value, 10);
            // to retrieve and trim the entered security code from the input field
            const securityCode = document.getElementById('securityCode').value.trim();

            const today = new Date(); // to get today’s date using the Date object for expiry validation (MDN Docs, 2024)
            // to get the current year from the Date object
            const currentYear = today.getFullYear();
            // to get the current month from the Date object and adjust for zero-based indexing
            const currentMonth = today.getMonth() + 1;

            // to validate the card number format against Mastercard’s BIN using a regular expression
            if (!/^(51|52|53|54|55)\d{14}$/.test(cardNumber)) {
                alert('Please enter a valid 16-digit Mastercard number starting with 51, 52, 53, 54 or 55.');
                return;
            }
            // to verify that the entered expiry date is not earlier than the current date
            if (expYear < currentYear || (expYear === currentYear && expMonth < currentMonth)) {
                alert('Your card has expired. Please use a valid card.');
                return;
            }
            // to validate that the security code is 3 or 4 digits long using a regular expression
            if (!/^\d{3,4}$/.test(securityCode)) {
                alert('Security code must be 3 or 4 digits.');
                return;
            }

            sendPaymentJSON(cardNumber, expMonth, expYear, securityCode); // to invoke the sendPaymentJSON function if all form inputs are valid
        });
    }
});



/* ----------------------------------------------------
   Bibliography (Harvard style)
   ----------------------------------------------------
   MDN Web Docs (2024) ‘Element.classList.toggle()’. Available at:
   https://developer.mozilla.org/en-US/docs/Web/API/DOMTokenList/toggle (Accessed: 26 April 2025).

   MDN Web Docs (2024) ‘Window.localStorage’. Available at:
   https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage (Accessed: 26 April 2025).

   MDN Web Docs (2024) ‘Element.querySelectorAll()’. Available at:
   https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll (Accessed: 27 April 2025).

   MDN Web Docs (2024) ‘Array.prototype.forEach()’. Available at: 
   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach (Accessed: 27 April 2025).
   
   MDN Web Docs (2024) ‘Element.style’. Available at:
   https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/style (Accessed: 27 April 2025).

   MDN Web Docs (2024) ‘String.prototype.padStart()’. Available at:
   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/padStart (Accessed: 26 April 2025).

   MDN Web Docs (2024) ‘Date’. Available at:
   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date (Accessed: 26 April 2025).
*/