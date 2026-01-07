import { useState } from 'react'

function BookingForm(props) {
    const [customerName, setCustomerName] = useState('')
    const [vehicleType, setVehicleType] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit(e) {
        e.preventDefault()
        if (!customerName || !vehicleType) {
            alert('Please fill all fields!')
            return
        }

        setLoading(true)
        
        try {
            const response = await fetch('http://localhost:5000/bookService', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    customerName: customerName,
                    packageName: props.packageData.name,
                    vehicleType: vehicleType
                })
            })
            
            const data = await response.json()
            alert(data.message)
            props.onClose()
        } catch (error) {
            alert('Booking failed! Server not running.')
        }
        
        setLoading(false)
    }

    return (
        <div className="modal-overlay">
            <div className="modal">
                <h2>Book Service</h2>
                <div className="package-details">
                    <h3>{props.packageData.name}</h3>
                    <p>Price: Rs. {props.packageData.price}</p>
                    <p>Services: {props.packageData.services}</p>
                    <p>Validity: {props.packageData.validity}</p>
                </div>
                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        placeholder="Your Name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                    />
                    <select value={vehicleType} onChange={(e) => setVehicleType(e.target.value)}>
                        <option value="">Select Vehicle Type</option>
                        <option value="Car">Car</option>
                        <option value="Bike">Bike</option>
                        <option value="SUV">SUV</option>
                        <option value="Truck">Truck</option>
                    </select>
                    <div className="button-group">
                        <button type="submit" disabled={loading}>
                            {loading ? 'Booking...' : 'Confirm Booking'}
                        </button>
                        <button type="button" onClick={props.onClose}>Cancel</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default BookingForm
