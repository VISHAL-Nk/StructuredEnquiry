import { useState } from 'react'
import PackageCard from './PackageCard'
import BookingForm from './BookingForm'

function PackageList() {
    const [selectedPackage, setSelectedPackage] = useState(null)
    const [showBooking, setShowBooking] = useState(false)

    const packages = [
        {
            id: 1,
            name: 'Basic Service',
            price: 1999,
            services: 'Oil Change, Filter Clean, Basic Check',
            validity: '30 Days',
            status: 'Available'
        },
        {
            id: 2,
            name: 'Standard Service',
            price: 3999,
            services: 'Oil Change, All Filters, Brake Check, AC Service',
            validity: '60 Days',
            status: 'Available'
        },
        {
            id: 3,
            name: 'Premium Service',
            price: 6999,
            services: 'Full Service, Body Polish, Interior Clean, Engine Wash',
            validity: '90 Days',
            status: 'Available'
        },
        {
            id: 4,
            name: 'Annual Package',
            price: 14999,
            services: 'Unlimited Basic Service, 4 Full Service, Free Pickup',
            validity: '365 Days',
            status: 'Expired'
        }
    ]

    function handleSelect(pkg) {
        setSelectedPackage(pkg)
        setShowBooking(true)
    }

    function handleClose() {
        setShowBooking(false)
        setSelectedPackage(null)
    }

    return (
        <div className="package-section">
            <h2>Our Service Packages</h2>
            <div className="package-list">
                {packages.map((pkg) => (
                    <PackageCard 
                        key={pkg.id} 
                        packageData={pkg} 
                        onSelect={handleSelect}
                    />
                ))}
            </div>
            {showBooking && selectedPackage && (
                <BookingForm 
                    packageData={selectedPackage} 
                    onClose={handleClose}
                />
            )}
        </div>
    )
}

export default PackageList
