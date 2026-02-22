import React from 'react'
import { Layout, Hero } from './components/Navigation'
import { Services, DataSection } from './components/Features'
import EmploymentForm from './components/EmploymentForm'
import Contact from './components/Contact'
import LogOn from './components/LogOn'
import Directory from './components/Directory'

function App() {
  const [view, setView] = React.useState('home');

  if (view === 'login') {
    return <LogOn onBack={() => setView('home')} />;
  }

  if (view === 'directory') {
    return <Directory onBack={() => setView('home')} />;
  }

  return (
    <Layout
      onLogOnClick={() => setView('login')}
      onDirectoryClick={() => setView('directory')}
    >
      <Hero />
      <div className="bg-white">
        <Services />
        <DataSection />
        <EmploymentForm />
        <Contact />
      </div>
    </Layout>
  )
}

export default App
