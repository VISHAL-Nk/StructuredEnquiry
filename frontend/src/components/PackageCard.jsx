function PackageCard(props) {
    return (
        <div className="package-card">
            <h3>{props.packageData.name}</h3>
            <p className="price">Rs. {props.packageData.price}</p>
            <p>Services: {props.packageData.services}</p>
            <p>Validity: {props.packageData.validity}</p>
            <p className={props.packageData.status === 'Available' ? 'available' : 'expired'}>
                Status: {props.packageData.status}
            </p>
            <button onClick={() => props.onSelect(props.packageData)}>Book Service</button>
        </div>
    )
}

export default PackageCard
