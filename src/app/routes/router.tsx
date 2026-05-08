import { Layout } from '@app/layouts/Layout';
import { 
  AboutPage, AcademyPage,AnalyticsPage,AnalyticsDetailPage,
  AssistForHelpersPage,AssistanceDetailsPage,
  CertificationPage,ErrorPage,ExportAcceleratorPage,
  ExportCaravanPage,ExportCaravanDetailPage,FinancialToolsPage,
  ListExhibitionsPage,LoadingPage,MainPage,MissionDetailPage,
  NewsDetailsPage,NewsPage,PartnersPage,PartnerDetailPage,
  RexPage,SearchDetailsPage,SearchPage,ServicesPage,
  StaffDetailsPage,StaffPage,StatisticsPage,StepsToExportPage,
  TradeHousesPage,TradeHouseDetailPage,SalesRepresentativeDetailPage,
  VendorPage,VendorsPage,ServiceProviderDetailPage
} from '@pages/index';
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
