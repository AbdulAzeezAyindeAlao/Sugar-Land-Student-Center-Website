const express = require('express'); // Import the Express framework for building web applications.
const bodyParser = require('body-parser');
const path = require('path'); // Import the path module to work with file and directory paths.

const app = express();
const port = 5501; // Define the port number the server will listen on.

// Serve static files for /frontend path (including html, css, js) 
app.use('/frontend', express.static(path.join(__dirname, '..', 'frontend')));




// Serve static files for /images path
app.use('/images', express.static(path.join(__dirname, '..', 'images')));

app.use(bodyParser.json()); // Middleware to parse JSON data
app.use(bodyParser.urlencoded({ extended: true })); // Middleware to parse URL-encoded data

// Available rooms map
const roomAvailability = {
  '201': true,
  '202': true,
  '203': true,
  '204': true,
  '205': true,
  '206': true,
};

// Store bookings by room/date
const bookings = {};

// Handle booking submissions (POST)
app.post('/submit-booking', (req, res) => {
  const { name, bookingDate, roomNumber } = req.body;

  // Debugging: Log the request body to check if the form data is being sent correctly
  console.log('Booking Request Received:', req.body);
 
  // Validation check: make sure fields are filled
  if (!name || !bookingDate || !roomNumber) {
    return res.json({ success: false, message: 'Fill each field.' }); 
  }

  // Check if room exists and is available
  if (!roomAvailability[roomNumber]) {
    return res.json({ success: false, message: `Room #${roomNumber} is not available for booking.` });
  }

  // Check if room is already booked for this date 
  const roomKey = `${roomNumber}-${bookingDate}`;
  if (bookings[roomKey]) {
    return res.json({ success: false, message: `Room #${roomNumber} has already been booked on ${bookingDate}.` });
  }

  // Save the booking
  bookings[roomKey] = { name, bookingDate };

  // Confirm booking success
  res.json({ success: true });
});

// Serve the confirmation page
app.get('/frontend/html/confirmation.html', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'html', 'confirmation.html'));
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}/frontend/html/homepage.html`);
});
