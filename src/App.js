import './App.css'

import {Switch, Route, Redirect} from 'react-router-dom'

import Login from './components/Login'

import Home from './components/Home'

import Jobs from './components/Jobs'

import ProtectedRoute from './components/ProtectedRoute'

import NotFound from './components/NotFound'

import JobItemDetails from './components/JobItemDetails'

// Inline Notifications page (no new file needed)
const Notifications = () => (
  <div className="page-container" style={{minHeight: '100vh', padding: '24px'}}>
    <h1 style={{color: '#fff', marginTop: 0}}>Notifications</h1>
    <ul style={{listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px'}}>
      <li style={{background: '#272727', color: '#f8fafc', padding: '16px', borderRadius: '8px'}}>Your profile was viewed by a recruiter.</li>
      <li style={{background: '#272727', color: '#f8fafc', padding: '16px', borderRadius: '8px'}}>New jobs matching "Frontend Developer" are available.</li>
      <li style={{background: '#272727', color: '#f8fafc', padding: '16px', borderRadius: '8px'}}>Application status updated for "Backend Engineer".</li>
    </ul>
  </div>
)

// Replace your code here
const App = () => (
  <Switch>
    <Route exact path="/login" component={Login} />
    <ProtectedRoute exact path="/" component={Home} />
    <ProtectedRoute exact path="/jobs" component={Jobs} />
    <ProtectedRoute exact path="/jobs/:id" component={JobItemDetails} />
    <ProtectedRoute exact path="/notifications" component={Notifications} />
    <Route exact path="/not-found" component={NotFound} />
    <Redirect to="/not-found" />
  </Switch>
)

export default App
