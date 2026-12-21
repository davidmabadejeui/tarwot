import { useEffect } from 'react';
import type { ReactElement } from 'react';
import { Brand, Button, EmptyState, Page, TopNav } from './components';
import type { NavItem } from './components';
import {
  IconArrowRight,
  IconBook,
  IconExplore,
  IconHome,
  IconLibrary,
  IconPortfolio,
} from './components/icons';
import { ToastHost } from './app/toast';
import { href, navigate, useRoute, useScrollTop } from './app/router';
import type { Route } from './app/router';
import HomeScreen from './screens/HomeScreen';
import ExploreScreen from './screens/ExploreScreen';
import CourseScreen from './screens/CourseScreen';
import LessonScreen from './screens/LessonScreen';
import LibraryScreen from './screens/LibraryScreen';
import PortfolioScreen from './screens/PortfolioScreen';
import PortfolioProjectScreen from './screens/PortfolioProjectScreen';
import PortfolioAddScreen from './screens/PortfolioAddScreen';
import PortfolioEditScreen from './screens/PortfolioEditScreen';
import ProfileScreen from './screens/ProfileScreen';
import SearchScreen from './screens/SearchScreen';
import SearchResultsScreen from './screens/SearchResultsScreen';
import NotificationsScreen from './screens/NotificationsScreen';
import AchievementsScreen from './screens/AchievementsScreen';
import ReportScreen from './screens/ReportScreen';
import {
  LoginScreen,
  OnboardingAccountScreen,
  OnboardingCompleteScreen,
  OnboardingExperienceScreen,
  OnboardingNotificationsScreen,
  OnboardingProfileScreen,
  OnboardingSkillsScreen,
  VerifyScreen,
  WelcomeScreen,
} from './screens/OnboardingScreens';

const TITLES: Record<string, string> = {
  '': 'Dashboard',
  explore: 'Explore',
  library: 'Library',
  portfolio: 'Portfolio',
  profile: 'Profile',
  search: 'Search',
  notifications: 'Notifications',
  achievements: 'Achievements',
  report: 'Progress report',
  course: 'Course',
  lesson: 'Lesson',
  onboarding: 'Onboarding',
  welcome: 'Welcome',
  login: 'Login',
  verify: 'Verify email',
};

function navItems(section: string, isRoot: boolean): NavItem[] {
  const active = (target: string) =>
    target === 'home' ? isRoot : section === target || (target === 'explore' && section === 'course');

  return [
    { label: 'Home', icon: <IconHome active={active('home')} />, active: active('home'), href: href('/') },
    { label: 'Explore', icon: <IconExplore active={active('explore')} />, active: active('explore'), href: href('/explore') },
    {
      label: 'Library',
      icon: <IconLibrary active={active('library')} />,
      active: active('library') || section === 'lesson',
      href: href('/library'),
    },
    {
      label: 'Portfolio',
      icon: <IconPortfolio active={active('portfolio')} />,
      active: active('portfolio'),
      href: href('/portfolio'),
    },
  ];
}

function NotFound({ route }: { route: Route }): ReactElement {
  return (
    <Page title="Page not found" subtitle={`Nothing lives at ${route.path} yet.`}>
      <EmptyState
        icon={<IconBook />}
        title="That screen does not exist"
        body="It may be part of a later release. Everything in V1 is reachable from the navigation above."
        action={
          <Button icon={<IconArrowRight color="#FFFFFF" />} onClick={() => navigate('/')}>
            Back to the dashboard
          </Button>
        }
      />
    </Page>
  );
}

function renderRoute(route: Route): ReactElement {
  const [section, action] = route.segments;
  switch (section) {
    case undefined:
      return <HomeScreen />;
    case 'explore':
      return <ExploreScreen />;
    case 'course':
      return <CourseScreen />;
    case 'lesson':
      return <LessonScreen />;
    case 'library':
      return <LibraryScreen />;
    case 'portfolio':
      if (!action) return <PortfolioScreen />;
      if (action === 'project') return <PortfolioProjectScreen />;
      if (action === 'add') return <PortfolioAddScreen />;
      if (action === 'edit') return <PortfolioEditScreen />;
      return <NotFound route={route} />;
    case 'profile':
      return <ProfileScreen />;
    case 'search':
      return action === 'results' ? <SearchResultsScreen /> : <SearchScreen />;
    case 'notifications':
      return <NotificationsScreen />;
    case 'achievements':
      return <AchievementsScreen />;
    case 'report':
      return <ReportScreen />;
    case 'welcome':
      return <WelcomeScreen />;
    case 'login':
      return <LoginScreen />;
    case 'verify':
      return <VerifyScreen />;
    case 'onboarding':
      if (action === 'experience') return <OnboardingExperienceScreen />;
      if (action === 'account') return <OnboardingAccountScreen />;
      if (action === 'profile') return <OnboardingProfileScreen />;
      if (action === 'notifications') return <OnboardingNotificationsScreen />;
      if (action === 'complete') return <OnboardingCompleteScreen />;
      return <OnboardingSkillsScreen />;
    default:
      return <NotFound route={route} />;
  }
}

export default function App(): ReactElement {
  const route = useRoute();
  const section = route.segments[0] ?? '';
  const root = route.path === '/';
  const immersive = ['onboarding', 'welcome', 'login', 'verify'].includes(section);

  useScrollTop(route.path);

  useEffect(() => {
    const label = TITLES[section] ?? 'Not found';
    document.title = `TARWOT — ${label}`;
  }, [section]);

  return (
    <div className={['app', immersive ? 'app--immersive' : ''].filter(Boolean).join(' ')}>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      {immersive ? null : (
        <TopNav
          brand={
            <a className="tw-topnav__home" href={href('/')} aria-label="TARWOT home">
              <Brand />
            </a>
          }
          items={navItems(section, root)}
          avatarSrc="/frame-image-0.jpg"
          avatarAlt="Hakim"
          profileHref={href('/profile')}
          searchHref={href('/search')}
          notificationsHref={href('/notifications')}
        />
      )}
      <div className="app-view" id="main-content" tabIndex={-1} key={route.path}>
        {renderRoute(route)}
      </div>
      <ToastHost />
    </div>
  );
}
