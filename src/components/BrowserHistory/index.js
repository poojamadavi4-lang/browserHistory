import './index.css'

const BrowserHistory = props => {
  const {initialHistoryList, onDeleteHistory} = props
  const {timeAccessed, logoUrl, title, domainUrl, id} = initialHistoryList

  const onDelete = () => {
    onDeleteHistory(id)
  }
  return (
    <li className="item-container">
      <div className="item-card">
        <div className="logo-and-titles-card">
          <p className="item-time">{timeAccessed}</p>
          <div className="logo-and-titles-card1">
            <img src={logoUrl} className="item-logo" alt="domain logo" />
            <p className="item-logo-name">{title}</p>
            <p className="item-website-name">{domainUrl}</p>
          </div>
        </div>
        <button
          onClick={onDelete}
          className="button"
          type="button"
          data-testid="delete"
        >
          <img
            src="https://assets.ccbp.in/frontend/react-js/delete-img.png"
            alt="delete"
            className="delete-logo"
          />
        </button>
      </div>
    </li>
  )
}

export default BrowserHistory
