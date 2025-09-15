import './OfficeAdress.css'

function OfficeAdress(props) {
  return (
    <div>
        <h3><b>{props.title}</b></h3>
            <p>Address: {props.address}</p>
            <hr />
            <p>Phone: <span className='secondary-text'>{props.phone}</span> </p>
            <p>Email: <span className='secondary-text'>{props.email}</span> </p>
    </div>
  )
}

export default OfficeAdress