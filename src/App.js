import './App.css'

import {Component} from 'react'
import BrowserHistory from './components/BrowserHistory'

const initialHistoryList = [
  {
    id: 0,
    timeAccessed: '07:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/instagram-img.png',
    title: 'Instagram',
    domainUrl: 'instagram.com',
  },
  {
    id: 1,
    timeAccessed: '05:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/twitter-img.png',
    title: 'Twitter. It’s what’s happening / Twitter',
    domainUrl: 'twitter.com',
  },
  {
    id: 2,
    timeAccessed: '04:35 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/facebook-img.png',
    title: 'Facebook – log in or sign up',
    domainUrl: 'facebook.com',
  },
  {
    id: 3,
    timeAccessed: '04:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/linkedin-img.png',
    title: 'LinkedIn: Log In or Sign Up',
    domainUrl: 'linkedin.com',
  },
  {
    id: 4,
    timeAccessed: '04:00 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/hashnode-img.png',
    title: 'Hashnode: Everything you need to start blogging as a developer!',
    domainUrl: 'hashnode.com',
  },
  {
    id: 5,
    timeAccessed: '03:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/github-img.png',
    title: 'GitHub: Where the world builds software · GitHub',
    domainUrl: 'github.com',
  },
  {
    id: 6,
    timeAccessed: '02:45 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/react-img.png',
    title: 'React – A JavaScript library for building user interfaces',
    domainUrl: 'reactjs.org',
  },
  {
    id: 7,
    timeAccessed: '01:25 PM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/stackoverflow-img.png',
    title: 'Stack Overflow - Where Developers Learn, Share, & Build Careers',
    domainUrl: 'stackoverflow.com',
  },
  {
    id: 8,
    timeAccessed: '09:25 AM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/gmail-img.png',
    title: 'Gmail',
    domainUrl: 'mail.google.com',
  },
  {
    id: 9,
    timeAccessed: '09:00 AM',
    logoUrl: 'https://assets.ccbp.in/frontend/react-js/google-img.png',
    title: 'Google',
    domainUrl: 'google.com',
  },
]

class App extends Component {
  state = {
    userInput: '',
    historyDetails: initialHistoryList,
    isTrue: true,
  }

  onUserSearch = event => {
    this.setState({userInput: event.target.value})
  }

  onDeleteHistory = id => {
    const {historyDetails} = this.state
    const OnDeleteFilter = historyDetails.filter(eachItem => eachItem.id !== id)
    this.setState({historyDetails: OnDeleteFilter})

    if (historyDetails.length === 1) {
      this.setState({isTrue: true})
    }
  }

  render() {
    const {userInput, historyDetails} = this.state
    console.log(userInput)

    const filterUserInput = historyDetails.filter(eachItem =>
      eachItem.title.toUpperCase().includes(userInput.toUpperCase()),
    )

    return (
      <div className="container">
        <div className="search-bar-card">
          <img
            src="https://assets.ccbp.in/frontend/react-js/history-website-logo-img.png"
            className="app-logo"
            alt="app logo"
          />
          <div className="search-input-card">
            <img
              src="https://assets.ccbp.in/frontend/react-js/search-img.png"
              className="search-logo"
              alt="search"
            />
            <input
              type="search"
              onChange={this.onUserSearch}
              className="input-box"
              placeholder="Search history"
            />
          </div>
        </div>

        <ul className="ul-list">
          {filterUserInput.length === 0 ? (
            <p className="error-msg">There is no history to show</p>
          ) : (
            filterUserInput.map(eachItem => (
              <BrowserHistory
                initialHistoryList={eachItem}
                key={eachItem.id}
                onDeleteHistory={this.onDeleteHistory}
              />
            ))
          )}
        </ul>
      </div>
    )
  }
}

export default App
