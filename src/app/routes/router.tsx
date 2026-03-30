import { Layout } from '@app/layouts/Layout';
import { AboutPage } from '@pages/aboutPage/AboutPage';
import { AcademyPage } from '@pages/academyPage/AcademyPage';
// import { AcademyDetailPage } from '@pages/academyDetailPage/AcademyDetailPage';
import { AnalyticsPage } from '@pages/analyticsPage/AnalyticsPage';
import { AnalyticsDetailPage } from '@pages/analyticsDetailPage/AnalyticsDetailPage';
import { AssistForHelpersPage } from '@pages/assistForHelpersPage/AssistForHelpersPage';
import { AssistanceDetailsPage } from '@pages/assistanceDetailsPage/AssistanceDetailsPage';
import { CertificationPage } from '@pages/certificationPage/CertificationPage';
import { ErrorPage } from '@pages/errorPage/ErrorPage';
import { ExportAcceleratorPage } from '@pages/exportAcceleratorPage/ExportAccelerator';
import { ExportCaravanPage } from '@pages/exportCaravanPage/ExportCaravanPage';
import { ExportCaravanDetailPage } from '@pages/exportCaravanDetailPage/ExportCaravanDetailPage';
import { FinancialToolsPage } from '@pages/financialToolsPage/FinancialToolsPage';
import { ListExhibitionsPage } from '@pages/list-exhibitions/ListExhibitionsPage';
import { LoadingPage } from '@pages/loadingPage/LoadingPage';
import { MainPage } from '@pages/mainPage/MainPage';
import { MissionDetailPage } from '@pages/missionDetailPage/MissionDetailPage';
import { NewsDetailsPage } from '@pages/newsDetailsPage/NewsDetailsPage';
import { NewsPage } from '@pages/newsPage/NewsPage';
import { PartnersPage } from '@pages/partnersPage/PartnersPage';
import { PartnerDetailPage } from '@pages/partnerDetailPage/PartnerDetailPage';
import { RexPage } from '@pages/REXPage/RexPage';
import { SearchDetailsPage } from '@pages/searchDetailsPage/SearchDetailsPage';
import { SearchPage } from '@pages/searchPage/SearchPage';
import { ServicesPage } from '@pages/servicesPage/ServicesPage';
import { StaffDetailsPage } from '@pages/staffDetailsPage/StaffDetailsPage';
import { StaffPage } from '@pages/staffPage/StaffPage';
import { StatisticsPage } from '@pages/statisticsPage/StatisticsPage';
import { StepsToExportPage } from '@pages/stepsToExportPage/StepsToExportPage';
import { TestPage } from '@pages/testPage/TestPage';
import { TradeHousesPage } from '@pages/tradeHousesPage/TradeHousesPage';
import { TradeHouseDetailPage } from '@pages/tradeHouseDetailPage/TradeHouseDetailPage';
import { SalesRepresentativeDetailPage } from '@pages/salesRepresentativeDetailPage/SalesRepresentativeDetailPage';
import { VendorPage } from '@pages/vendorPage/VendorPage';
import { VendorsPage } from '@pages/vendorsPage/VendorsPage';
import { ServiceProviderDetailPage } from '@pages/serviceProviderDetailPage/ServiceProviderDetailPage';
import { paths } from '@shared/constants/consts';
import { createBrowserRouter } from 'react-router-dom';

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
          path: paths.test,
          element: <TestPage />,
        },
        {
          path: paths.newsDetails,
          element: <NewsDetailsPage />,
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
