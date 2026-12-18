import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { PublicLayout } from '@/layouts/PublicLayout';

const HomePage = lazy(() =>
  import('@/pages/Home/HomePage').then((m) => ({ default: m.HomePage })),
);
const AboutAssociationPage = lazy(() =>
  import('@/pages/About/AboutAssociationPage').then((m) => ({
    default: m.AboutAssociationPage,
  })),
);
const AboutDepartmentPage = lazy(() =>
  import('@/pages/About/AboutDepartmentPage').then((m) => ({
    default: m.AboutDepartmentPage,
  })),
);
const AboutInstitutePage = lazy(() =>
  import('@/pages/About/AboutInstitutePage').then((m) => ({
    default: m.AboutInstitutePage,
  })),
);
const AboutHeraldPage = lazy(() =>
  import('@/pages/About/AboutHeraldPage').then((m) => ({
    default: m.AboutHeraldPage,
  })),
);
const FacultyPage = lazy(() =>
  import('@/pages/Faculty/FacultyPage').then((m) => ({ default: m.FacultyPage })),
);
const FacultyAdvisorsPage = lazy(() =>
  import('@/pages/Faculty/FacultyAdvisorsPage').then((m) => ({
    default: m.FacultyAdvisorsPage,
  })),
);
const AssociationMembersPage = lazy(() =>
  import('@/pages/Association/AssociationMembersPage').then((m) => ({
    default: m.AssociationMembersPage,
  })),
);
const HeraldTeamPage = lazy(() =>
  import('@/pages/Herald/HeraldTeamPage').then((m) => ({
    default: m.HeraldTeamPage,
  })),
);
const HeraldNewslettersPage = lazy(() =>
  import('@/pages/Herald/HeraldNewslettersPage').then((m) => ({
    default: m.HeraldNewslettersPage,
  })),
);
const EventsPage = lazy(() =>
  import('@/pages/Events/EventsPage').then((m) => ({ default: m.EventsPage })),
);
const EventRegistrationPage = lazy(() =>
  import('@/pages/Events/EventRegistrationPage').then((m) => ({
    default: m.EventRegistrationPage,
  })),
);
const ProjectsPage = lazy(() =>
  import('@/pages/Projects/ProjectsPage').then((m) => ({
    default: m.ProjectsPage,
  })),
);
const GalleryPage = lazy(() =>
  import('@/pages/Gallery/GalleryPage').then((m) => ({ default: m.GalleryPage })),
);
const NotificationsPage = lazy(() =>
  import('@/pages/Notifications/NotificationsPage').then((m) => ({
    default: m.NotificationsPage,
  })),
);
const ResourcesPage = lazy(() =>
  import('@/pages/Resources/ResourcesPage').then((m) => ({
    default: m.ResourcesPage,
  })),
);
const DownloadsPage = lazy(() =>
  import('@/pages/Resources/DownloadsPage').then((m) => ({
    default: m.DownloadsPage,
  })),
);
const FormsPage = lazy(() =>
  import('@/pages/Forms/FormsPage').then((m) => ({ default: m.FormsPage })),
);
const ComponentListPage = lazy(() =>
  import('@/pages/Components/ComponentListPage').then((m) => ({
    default: m.ComponentListPage,
  })),
);
const ComponentRequestPage = lazy(() =>
  import('@/pages/Components/ComponentRequestPage').then((m) => ({
    default: m.ComponentRequestPage,
  })),
);
const SuggestionsPage = lazy(() =>
  import('@/pages/Suggestions/SuggestionsPage').then((m) => ({
    default: m.SuggestionsPage,
  })),
);
const DeveloperPage = lazy(() =>
  import('@/pages/Developer/DeveloperPage').then((m) => ({
    default: m.DeveloperPage,
  })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/NotFound/NotFoundPage').then((m) => ({
    default: m.NotFoundPage,
  })),
);

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />

        {/* About */}
        <Route path="/about/association" element={<AboutAssociationPage />} />
        <Route path="/about/department" element={<AboutDepartmentPage />} />
        <Route path="/about/institute" element={<AboutInstitutePage />} />
        <Route path="/about/herald" element={<AboutHeraldPage />} />

        {/* People */}
        <Route path="/faculty" element={<FacultyPage />} />
        <Route path="/faculty-advisors" element={<FacultyAdvisorsPage />} />
        <Route path="/association" element={<AssociationMembersPage />} />
        <Route path="/herald/team" element={<HeraldTeamPage />} />

        {/* Initiatives & Media */}
        <Route path="/events" element={<EventsPage />} />
        <Route path="/events/register" element={<EventRegistrationPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/gallery" element={<GalleryPage />} />
        <Route path="/herald/newsletters" element={<HeraldNewslettersPage />} />
        <Route path="/notifications" element={<NotificationsPage />} />

        {/* Resources & Lab */}
        <Route path="/downloads" element={<DownloadsPage />} />
        <Route path="/resources" element={<ResourcesPage />} />
        <Route path="/forms" element={<FormsPage />} />
        <Route path="/components" element={<ComponentListPage />} />
        <Route path="/components/request" element={<ComponentRequestPage />} />
        <Route path="/suggestions" element={<SuggestionsPage />} />
        <Route path="/developer" element={<DeveloperPage />} />

        {/* Legacy *.html clean redirects */}
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route
          path="/about-association.html"
          element={<Navigate to="/about/association" replace />}
        />
        <Route
          path="/about-dept.html"
          element={<Navigate to="/about/department" replace />}
        />
        <Route
          path="/about-institute.html"
          element={<Navigate to="/about/institute" replace />}
        />
        <Route
          path="/about-herald.html"
          element={<Navigate to="/about/herald" replace />}
        />
        <Route path="/faculty.html" element={<Navigate to="/faculty" replace />} />
        <Route
          path="/faculty-advisor.html"
          element={<Navigate to="/faculty-advisors" replace />}
        />
        <Route
          path="/association-members.html"
          element={<Navigate to="/association" replace />}
        />
        <Route
          path="/herald-team.html"
          element={<Navigate to="/herald/team" replace />}
        />
        <Route
          path="/herald-newsletters.html"
          element={<Navigate to="/herald/newsletters" replace />}
        />
        <Route path="/events.html" element={<Navigate to="/events" replace />} />
        <Route
          path="/event-registration.html"
          element={<Navigate to="/events/register" replace />}
        />
        <Route path="/projects.html" element={<Navigate to="/projects" replace />} />
        <Route path="/gallery.html" element={<Navigate to="/gallery" replace />} />
        <Route
          path="/notifications.html"
          element={<Navigate to="/notifications" replace />}
        />
        <Route path="/downloads.html" element={<Navigate to="/downloads" replace />} />
        <Route path="/resources.html" element={<Navigate to="/resources" replace />} />
        <Route
          path="/forms-applications.html"
          element={<Navigate to="/forms" replace />}
        />
        <Route
          path="/component-list.html"
          element={<Navigate to="/components" replace />}
        />
        <Route
          path="/component-request.html"
          element={<Navigate to="/components/request" replace />}
        />
        <Route
          path="/suggestions.html"
          element={<Navigate to="/suggestions" replace />}
        />
        <Route path="/developer.html" element={<Navigate to="/developer" replace />} />

        {/* 404 */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
