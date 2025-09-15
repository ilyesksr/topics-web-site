import './BreadCrumb.css'

function BreadCrumb(props) {
  return (
         <div className="site-header d-flex flex-column justify-content-start p-5">
        <div className="conatiner p-5 ms-5">
          <nav aria-label="breadcrumb">
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <a href="#">{props.page1}</a>
              </li>
              <li className="breadcrumb-item active" aria-current="page">
                {props.current}
              </li>
            </ol>
          </nav>
          <h1 className="fw-bold text-light">{props.current}</h1>
        </div>
      </div>
  )
}

export default BreadCrumb