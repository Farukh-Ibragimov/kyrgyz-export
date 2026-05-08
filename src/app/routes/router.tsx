import { Layout } from '@app/layouts/Layout';
import { paths } from '@shared/constants/consts';
import { createBrowserRouter } from 'react-router-dom';
import { lazy } from 'react';

const AboutPage = lazy(() => import('@pages/aboutPage/AboutPage').then((module) => ({ default: module.AboutPage })));
const AcademyPage = lazy(() => import('@pages/academyPage/AcademyPage').then((module) => ({ default: module.AcademyPage })));
const AnalyticsPage = lazy(() => import('@pages/analyticsPage/AnalyticsPage').then((module) => ({ default: module.AnalyticsPage })));
const AnalyticsDetailPage = lazy(() => import('@pages/analyticsDetailPage/AnalyticsDetailPage').then((module) => ({ default: module.AnalyticsDetailPage })));
const AssistForHelpersPage = lazy(() => import('@pages/assistForHelpersPage/AssistForHelpersPage').then((module) => ({ default: module.AssistForHelpersPage })));
const AssistanceDetailsPage = lazy(() => import('@pages/assistanceDetailsPage/AssistanceDetailsPage').then((module) => ({ default: module.AssistanceDetailsPage })));
const CertificationPage = lazy(() => import('@pages/certificationPage/CertificationPage').then((module) => ({ default: module.CertificationPage })));
const ErrorPage = lazy(() => import('@pages/errorPage/ErrorPage').then((module) => ({ default: module.ErrorPage })));
const ExportAcceleratorPage = lazy(() => import('@pages/exportAcceleratorPage/ExportAccelerator').then((module) => ({ default: module.ExportAcceleratorPage })));
const ExportCaravanPage = lazy(() => import('@pages/exportCaravanPage/ExportCaravanPage').then((module) => ({ default: module.ExportCaravanPage })));
const ExportCaravanDetailPage = lazy(() => import('@pages/exportCaravanDetailPage/ExportCaravanDetailPage').then((module) => ({ default: module.ExportCaravanDetailPage })));
const FinancialToolsPage = lazy(() => import('@pages/financialToolsPage/FinancialToolsPage').then((module) => ({ default: module.FinancialToolsPage })));
const ListExhibitionsPage = lazy(() => import('@pages/list-exhibitions/ListExhibitionsPage').then((module) => ({ default: module.ListExhibitionsPage })));
const LoadingPage = lazy(() => import('@pages/loadingPage/LoadingPage').then((module) => ({ default: module.LoadingPage })));
const MainPage = lazy(() => import('@pages/mainPage/MainPage').then((module) => ({ default: module.MainPage })));
const MissionDetailPage = lazy(() => import('@pages/missionDetailPage/MissionDetailPage').then((module) => ({ default: module.MissionDetailPage })));
const NewsDetailsPage = lazy(() => import('@pages/newsDetailsPage/NewsDetailsPage').then((module) => ({ default: module.NewsDetailsPage })));
const NewsPage = lazy(() => import('@pages/newsPage/NewsPage').then((module) => ({ default: module.NewsPage })));
const PartnersPage = lazy(() => import('@pages/partnersPage/PartnersPage').then((module) => ({ default: module.PartnersPage })));
const PartnerDetailPage = lazy(() => import('@pages/partnerDetailPage/PartnerDetailPage').then((module) => ({ default: module.PartnerDetailPage })));
const RexPage = lazy(() => import('@pages/REXPage/RexPage').then((module) => ({ default: module.RexPage })));
const SearchDetailsPage = lazy(() => import('@pages/searchDetailsPage/SearchDetailsPage').then((module) => ({ default: module.SearchDetailsPage })));
const SearchPage = lazy(() => import('@pages/searchPage/SearchPage').then((module) => ({ default: module.SearchPage })));
const ServicesPage = lazy(() => import('@pages/servicesPage/ServicesPage').then((module) => ({ default: module.ServicesPage })));
const StaffDetailsPage = lazy(() => import('@pages/staffDetailsPage/StaffDetailsPage').then((module) => ({ default: module.StaffDetailsPage })));
const StaffPage = lazy(() => import('@pages/staffPage/StaffPage').then((module) => ({ default: module.StaffPage })));
const StatisticsPage = lazy(() => import('@pages/statisticsPage/StatisticsPage').then((module) => ({ default: module.StatisticsPage })));
const StepsToExportPage = lazy(() => import('@pages/stepsToExportPage/StepsToExportPage').then((module) => ({ default: module.StepsToExportPage })));
const TradeHousesPage = lazy(() => import('@pages/tradeHousesPage/TradeHousesPage').then((module) => ({ default: module.TradeHousesPage })));
const TradeHouseDetailPage = lazy(() => import('@pages/tradeHouseDetailPage/TradeHouseDetailPage').then((module) => ({ default: module.TradeHouseDetailPage })));
const SalesRepresentativeDetailPage = lazy(() => import('@pages/salesRepresentativeDetailPage/SalesRepresentativeDetailPage').then((module) => ({ default: module.SalesRepresentativeDetailPage })));
const VendorPage = lazy(() => import('@pages/vendorPage/VendorPage').then((module) => ({ default: module.VendorPage })));
const VendorsPage = lazy(() => import('@pages/vendorsPage/VendorsPage').then((module) => ({ default: module.VendorsPage })));
const ServiceProviderDetailPage = lazy(() => import('@pages/serviceProviderDetailPage/ServiceProviderDetailPage').then((module) => ({ default: module.ServiceProviderDetailPage })));

export const router = () =>
  createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      errorElement: <ErrorPage />,
      children: [
        {
          path: paths.main,
          element: <MainPage />,
        },
        {
          path: paths.loading,
          element: <LoadingPage />,
        },
        {
          path: paths.about,
          element: <AboutPage />,
        },
        {
          path: paths.listExhibitions,
          element: <ListExhibitionsPage />,
        }, 
        {
          path: 'exhibitions/:id',
          element: <MissionDetailPage />,
        },
        {
          path: paths.statistics,
          element: <StatisticsPage />,
        },
        {
          path: paths.tradeHouses,
          element: <TradeHousesPage />,
        },
        {
          path: `${paths.tradeHouses}/:id`,
          element: <TradeHouseDetailPage />,
        },
        {
          path: `${paths.tradeHouses}/representative/:id`,
          element: <SalesRepresentativeDetailPage />,
        },
        {
          path: paths.stepsToExport,
          element: <StepsToExportPage />,
        },
        {
          path: paths.services,
          element: <ServicesPage />,
        },
        {
          path: paths.academy,
          element: <AcademyPage />,
        },
        {
          path: paths.financialTools,
          element: <FinancialToolsPage />,
        },
        {
          path: paths.analytics,
          element: <AnalyticsPage />,
        },
        {
          path: '/analytics/:id',
          element: <AnalyticsDetailPage />,
        },
        {
          path: paths.exportCaravan,
          element: <ExportCaravanPage />,
        },
        {
          path: `${paths.exportCaravan}/:id`,
          element: <ExportCaravanDetailPage />,
        },
        {
          path: paths.staff,
          element: <StaffPage />,
        },
        {
          path: paths.staffDetails,
          element: <StaffDetailsPage />,
        },
        {
          path: paths.certification,
          element: <CertificationPage />,
        },
        {
          path: paths.partners,
          element: <PartnersPage />,
        },
        {
          path: `${paths.partners}/:id`,
          element: <PartnerDetailPage />,
        },
        {
          path: paths.rex,
          element: <RexPage />,
        },
        {
          path: paths.vendors,
          element: <VendorsPage />,
        },
        {
          path: `${paths.vendors}/:id`,
          element: <ServiceProviderDetailPage />,
        },
        {
          path: paths.vendor,
          element: <VendorPage />,
        },
        {
          path: paths.assistForHelpers,
          element: <AssistForHelpersPage />,
        },
        {
          path: `${paths.assistForHelpers}/:id`,
          element: <AssistanceDetailsPage />,
        },
        {
          path: paths.news,
          element: <NewsPage />,
        },
        {
          path: '/news/:id',
          element: <NewsDetailsPage />,
        },
        {
          path: paths.exportAccelerator,
          element: <ExportAcceleratorPage />,
        },
        {
          path: paths.search,
          element: <SearchPage />,
        },
        {
          path: '/search/:type/:model/:id',
          element: <SearchDetailsPage />,
        },
        {
          path: paths.error,
          element: <ErrorPage />,
        },
      ],
    },
  ]);
