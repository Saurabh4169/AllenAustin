import { lazy, Suspense, useState } from 'react';
import BottomNav from './components/BottomNav';

const SplashLoginScreen = lazy(() => import('./screens/SplashLoginScreen'));
const HomeScreen = lazy(() => import('./screens/HomeScreen'));
const ServicesScreen = lazy(() => import('./screens/ServicesScreen'));
const ServiceDetailScreen = lazy(() => import('./screens/ServiceDetailScreen'));
const ApproachScreen = lazy(() => import('./screens/ApproachScreen'));
const InsightsScreen = lazy(() => import('./screens/InsightsScreen'));
const InsightDetailScreen = lazy(() => import('./screens/InsightDetailScreen'));
const TeamScreen = lazy(() => import('./screens/TeamScreen'));
const PartnerProfileScreen = lazy(() => import('./screens/PartnerProfileScreen'));
const AccountScreen = lazy(() => import('./screens/AccountScreen'));
const ContactScreen = lazy(() => import('./screens/ContactScreen'));
const BookConsultationScreen = lazy(() => import('./screens/BookConsultationScreen'));
const MyBookingsScreen = lazy(() => import('./screens/MyBookingsScreen'));
const BookingDetailScreen = lazy(() => import('./screens/BookingDetailScreen'));

function ScreenLoader() {
  return (
    <div
      style={{
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#5C6378',
        fontSize: 13,
      }}
    >
      Loading...
    </div>
  );
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [activeTab, setActiveTab] = useState('home');
  const [subView, setSubView] = useState(null); // { type: 'service' | 'approach' | 'insight' | 'partner' | 'contact', data?: any }
  const [savedInsightIds, setSavedInsightIds] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const handleLogin = (email) => {
    setUserEmail(email);
    setIsAuthenticated(true);
    setActiveTab('home');
    setSubView(null);
  };

  const handleGuest = () => {
    setUserEmail('');
    setIsAuthenticated(true);
    setActiveTab('home');
    setSubView(null);
  };

  const handleSignOut = () => {
    setUserEmail('');
    setIsAuthenticated(false);
    setSubView(null);
  };

  const handleNavigate = (tab) => {
    setActiveTab(tab);
    setSubView(null);
  };

  const toggleSaveInsight = (id) => {
    setSavedInsightIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const openContact = (topic = '') => {
    setSubView({ type: 'contact', data: topic });
  };

  const openBookConsultation = (serviceTitle = '') => {
    setSubView({ type: 'book', data: serviceTitle });
  };

  const handleSearchSubmit = (query) => {
    setSearchQuery(query);
    setActiveTab('insights');
    setSubView(null);
  };

  const renderScreen = () => {
    if (!isAuthenticated) {
      return <SplashLoginScreen onLogin={handleLogin} onGuest={handleGuest} />;
    }

    if (subView) {
      switch (subView.type) {
        case 'service':
          return (
            <ServiceDetailScreen
              service={subView.data}
              onBack={() => setSubView(null)}
              onDiscuss={(topic) => openContact(topic)}
              onBookConsultation={(serviceTitle) => openBookConsultation(serviceTitle)}
            />
          );
        case 'book':
          return (
            <BookConsultationScreen
              initialService={subView.data}
              userEmail={userEmail}
              onBack={() => setSubView(null)}
              onViewBookings={() => {
                setSubView(null);
                setActiveTab('bookings');
              }}
              onBackHome={() => {
                setSubView(null);
                setActiveTab('home');
              }}
            />
          );
        case 'booking-detail':
          return (
            <BookingDetailScreen
              booking={subView.data}
              onBack={() => setSubView(null)}
              onUpdated={(updated) => setSubView({ type: 'booking-detail', data: updated })}
            />
          );
        case 'team':
          return (
            <TeamScreen
              onSelectPartner={(partner) => setSubView({ type: 'partner', data: partner })}
            />
          );
        case 'approach':
          return (
            <ApproachScreen
              onBack={() => setSubView(null)}
              onContact={(topic) => openContact(topic)}
            />
          );
        case 'insight':
          return (
            <InsightDetailScreen
              insight={subView.data}
              isSaved={savedInsightIds.includes(subView.data?.id)}
              onToggleSave={toggleSaveInsight}
              onBack={() => setSubView(null)}
              onContact={(topic) => openContact(topic)}
            />
          );
        case 'partner':
          return (
            <PartnerProfileScreen
              partner={subView.data}
              onBack={() => setSubView(null)}
              onContact={(topic) => openContact(topic)}
            />
          );
        case 'contact':
          return (
            <ContactScreen
              initialTopic={subView.data}
              userEmail={userEmail}
              onBack={() => setSubView(null)}
              onSubmitted={(entry) => setEnquiries((prev) => [...prev, entry])}
            />
          );
        default:
          break;
      }
    }

    switch (activeTab) {
      case 'home':
        return (
          <HomeScreen
            onNavigate={handleNavigate}
            onSelectService={(service) => setSubView({ type: 'service', data: service })}
            onSelectInsight={(insight) => setSubView({ type: 'insight', data: insight })}
            onSelectPartner={(partner) => setSubView({ type: 'partner', data: partner })}
            onOpenContact={openContact}
            onSearchSubmit={handleSearchSubmit}
          />
        );
      case 'services':
        return (
          <ServicesScreen
            onSelectService={(service) => setSubView({ type: 'service', data: service })}
            onOpenApproach={() => setSubView({ type: 'approach' })}
          />
        );
      case 'insights':
        return (
          <InsightsScreen
            onSelectInsight={(insight) => setSubView({ type: 'insight', data: insight })}
            savedIds={savedInsightIds}
            initialQuery={searchQuery}
          />
        );
      case 'bookings':
        return (
          <MyBookingsScreen
            onSelectBooking={(booking) => setSubView({ type: 'booking-detail', data: booking })}
            onBookConsultation={() => openBookConsultation()}
          />
        );
      case 'team':
        return (
          <TeamScreen
            onSelectPartner={(partner) => setSubView({ type: 'partner', data: partner })}
          />
        );
      case 'account':
        return (
          <AccountScreen
            userEmail={userEmail}
            savedCount={savedInsightIds.length}
            onOpenTeam={() => setSubView({ type: 'team' })}
            onOpenContact={() => openContact()}
            onOpenInsights={() => handleNavigate('insights')}
            onSignOut={handleSignOut}
            onSignIn={() => setIsAuthenticated(false)}
          />
        );
      default:
        return null;
    }
  };

  return (
    <main className="app-shell">
      <Suspense fallback={<ScreenLoader />}>{renderScreen()}</Suspense>
      {isAuthenticated && <BottomNav activeTab={activeTab} onNavigate={handleNavigate} />}
    </main>
  );
}
