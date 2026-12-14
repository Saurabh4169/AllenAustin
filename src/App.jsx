import { useState } from 'react';
import BottomNav from './components/BottomNav';
import HomeScreen from './screens/HomeScreen';
import SplashLoginScreen from './screens/SplashLoginScreen';
import ServicesScreen from './screens/ServicesScreen';
import ServiceDetailScreen from './screens/ServiceDetailScreen';
import ApproachScreen from './screens/ApproachScreen';
import InsightsScreen from './screens/InsightsScreen';
import InsightDetailScreen from './screens/InsightDetailScreen';
import TeamScreen from './screens/TeamScreen';
import PartnerProfileScreen from './screens/PartnerProfileScreen';
import AccountScreen from './screens/AccountScreen';
import ContactScreen from './screens/ContactScreen';
import BookConsultationScreen from './screens/BookConsultationScreen';
import MyBookingsScreen from './screens/MyBookingsScreen';
import BookingDetailScreen from './screens/BookingDetailScreen';
import HelpSupportScreen from './screens/HelpSupportScreen';
import IndustriesScreen from './screens/IndustriesScreen';
import SettingsScreen from './screens/SettingsScreen';
import LeadershipBreakfastScreen from './screens/LeadershipBreakfastScreen';
import { PrivacyScreen, ClientReviewsScreen } from './screens/PrivacyReviewsScreen';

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
        case 'help':
          return (
            <HelpSupportScreen
              initialTab={subView.data || 'chat'}
              onBack={() => setSubView(null)}
            />
          );
        case 'industries':
          return (
            <IndustriesScreen
              onBack={() => setSubView(null)}
              onContact={(topic) => openContact(topic)}
            />
          );
        case 'settings':
          return <SettingsScreen onBack={() => setSubView(null)} />;
        case 'breakfast':
          return <LeadershipBreakfastScreen onBack={() => setSubView(null)} />;
        case 'privacy':
          return <PrivacyScreen onBack={() => setSubView(null)} />;
        case 'reviews':
          return <ClientReviewsScreen onBack={() => setSubView(null)} />;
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
            onOpenBookings={() => handleNavigate('bookings')}
            onOpenApproach={() => setSubView({ type: 'approach' })}
            onOpenIndustries={() => setSubView({ type: 'industries' })}
            onOpenBreakfast={() => setSubView({ type: 'breakfast' })}
            onOpenHelp={(tab) => setSubView({ type: 'help', data: tab })}
            onOpenTeam={() => setSubView({ type: 'team' })}
            onOpenContact={() => openContact()}
            onOpenInsights={() => handleNavigate('insights')}
            onOpenReviews={() => setSubView({ type: 'reviews' })}
            onOpenPrivacy={() => setSubView({ type: 'privacy' })}
            onOpenSettings={() => setSubView({ type: 'settings' })}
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
      {renderScreen()}
      {isAuthenticated && <BottomNav activeTab={activeTab} onNavigate={handleNavigate} />}
    </main>
  );
}
