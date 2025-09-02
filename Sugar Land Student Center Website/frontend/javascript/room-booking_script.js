document.addEventListener('DOMContentLoaded', () => { 
    // Wait for the DOM to fully load before executing the script
    document.querySelectorAll('.bookingForm').forEach(form => {
      // Select all elements with the class 'bookingForm' and iterate over them
      form.addEventListener('submit', function(e) {
        e.preventDefault();
        // Prevent the default form submission behavior (e.g., page reload)

        const nameValue = form.querySelector('input[name="name"]').value.trim();
        // Get the value of the 'name' input field and remove any leading/trailing whitespace
        const dateValue = form.querySelector('input[name="bookingDate"]').value;
        // Get the value of the 'bookingDate' input field
        const roomNumber = form.querySelector('input[name="roomNumber"]').value;
        // Get the value of the 'roomNumber' input field
        const errorMessage = form.querySelector('.error-message');
        // Select the element with the class 'error-message' within the form
        errorMessage.textContent = '';
        // Clear any previous error messages

        // Validation check: make sure fields are filled
        if (!nameValue || !dateValue) {
          errorMessage.textContent = "Fill each field.";
          // Display an error message if required fields are empty
          return;
        }

        const bookingData = {
          name: nameValue,
          bookingDate: dateValue,
          roomNumber: roomNumber
        };
        // Create an object containing the booking data to be sent to the server

        // Debugging: Log the booking data to check if the form data is being sent correctly
        console.log("Booking data:", bookingData);

        // Send booking data to the server
        fetch('/submit-booking', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          // Specify that the request body is in JSON format
          body: JSON.stringify(bookingData)
          // Convert the booking data object to a JSON string and include it in the request body
        })
        .then(response => response.json()) // Parse JSON response
        .then(data => {
          if (data.success) {
            // If the server responds with success, redirect to the confirmation page
            // Pass the room number and booking date as query parameters
            window.location.href = `confirmation.html?room=${roomNumber}&date=${dateValue}`;
          } else {
            // If the server responds with something else, redirect to the decline page
            // Pass the error message as a query parameter
            window.location.href = `room_decline.html?message=${encodeURIComponent(data.message)}`;
          }
        })
        .catch(error => {
          // Handle any errors that occur during the fetch request
          console.error('Error:', error);
          errorMessage.textContent = 'Something went wrong. Try again later.';
          // Display a generic error message to the user
        });
      });
    });
  });
  