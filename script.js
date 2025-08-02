function searchHotels() {
    const location = document.getElementById('location').value;
    const checkin = document.getElementById('checkin').value;
    const checkout = document.getElementById('checkout').value;
    const guests = document.getElementById('guests').value;
    const priceFilter = document.getElementById('priceFilter').value;
    const hotelList = document.getElementById('hotel-list');

    const hotels = getHotelData(location, priceFilter);

    if (hotels.length === 0) {
        hotelList.innerHTML = "<p>No hotels found matching your criteria.</p>";
    } else {
        hotelList.innerHTML = hotels.map(hotel => `
            <div class="hotel-item">
                <h3>${hotel.name}</h3>
                <p>Location: ${hotel.location}</p>
                <p>Price: ₹${hotel.price}/night</p>
                <p>Guests: ${guests}</p>
                <p>Contact: ${hotel.contact}</p>
                <p><a href="${hotel.bookingLink}" target="_blank">Book Now</a></p>
            </div>
        `).join('');
    }
}

function getHotelData(location, priceFilter) {
    const allHotels = [
        { name: 'Hotel Amaravathi', location: 'Guntur', price: 1500, bookingLink: 'https://example.com/hotel1', contact: '+91 863 1234567' },
        { name: 'Fortune Murali Park', location: 'Vijayawada', price: 2500, bookingLink: 'https://example.com/hotel2', contact: '+91 866 9876543' },
        { name: 'Hotel Sitara Paradise', location: 'Tenali', price: 1200, bookingLink: 'https://example.com/hotel3', contact: '+91 8646 112233' },
        { name: 'Hotel Swarna Palace', location: 'Guntur', price: 1800, bookingLink: 'https://example.com/hotel4', contact: '+91 863 4567890' },
        { name: "Hotel Grand Nagarjuna", location: "Ongole", price: 2000, bookingLink: "https://example.com/hotel5", contact: '+91 8592 556677' },
        { name: "Hotel Srikrishna Residency", location: "Narasaraopet", price: 1300, bookingLink: "https://example.com/hotel6", contact: '+91 8647 889900' },
        { name: 'Hotel Manasa Residency', location: 'Mangalagiri', price: 1600, bookingLink: 'https://example.com/hotel7', contact: '+91 8645 223344' },
        { name: 'Hotel Sri Sai Residency', location: 'Chilakaluripet', price: 1100, bookingLink: 'https://example.com/hotel8', contact: '+91 8647 667788' },
        { name: 'Hotel Vasantha Inn', location: 'Sattenapalli', price: 1400, bookingLink: 'https://example.com/hotel9', contact: '+91 8642 990011' },
        { name: 'Hotel Vijaya Grand', location: 'Ponnur', price: 1700, bookingLink: 'https://example.com/hotel10', contact: '+91 8648 334455' },
        { name: 'Hotel Aditya', location: 'Vinukonda', price: 1900, bookingLink: 'https://example.com/hotel11', contact: '+91 8646 778899' },
        { name: "Hotel Royal Park", location: "Repalle", price: 1250, bookingLink: 'https://example.com/hotel12', contact: '+91 8648 112233' }
    ];

    let filteredHotels = allHotels.filter(hotel => {
        if (location === '') {
            return true;
        }
        return hotel.location.toLowerCase().includes(location.toLowerCase());
    });
    if (priceFilter) {
        filteredHotels = filteredHotels.filter(hotel => hotel.price <= parseInt(priceFilter));
    }
    return filteredHotels;
}