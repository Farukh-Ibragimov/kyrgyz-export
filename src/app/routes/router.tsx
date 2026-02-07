import { Layout } from '@app/layouts/Layout';
import { AboutPage } from '@pages/aboutPage/AboutPage';
import { AcademyPage } from '@pages/academyPage/AcademyPage';
import { AnalyticsPage } from '@pages/analyticsPage/AnalyticsPage';
import { AssistForHelpersPage } from '@pages/assistForHelpersPage/AssistForHelpersPage';
import { CertificationPage } from '@pages/certificationPage/CertificationPage';
import { ErrorPage } from '@pages/errorPage/ErrorPage';
import { ExportAcceleratorPage } from '@pages/exportAcceleratorPage/ExportAccelerator';
import { ExportCaravanPage } from '@pages/exportCaravanPage/ExportCaravanPage';
import { FinancialToolsPage } from '@pages/financialToolsPage/FinancialToolsPage';
import { NewsDetailsPage } from '@pages/newsDetailsPage/NewsDetailsPage';
import { ListExhibitionsPage } from '@pages/list-exhibitions/ListExhibitionsPage';
import { LoadingPage } from '@pages/loadingPage/LoadingPage';
import { MainPage } from '@pages/mainPage/MainPage';
import { NewsPage } from '@pages/newsPage/NewsPage';
import { PartnersPage } from '@pages/partnersPage/PartnersPage';
import { RexPage } from '@pages/REXPage/RexPage';
import { ServicesPage } from '@pages/servicesPage/ServicesPage';
import { StaffDetailsPage } from '@pages/staffDetailsPage/StaffDetailsPage';
import { StaffPage } from '@pages/staffPage/StaffPage';
import { StatisticsPage } from '@pages/statisticsPage/StatisticsPage';
import { StepsToExportPage } from '@pages/stepsToExportPage/StepsToExportPage';
import { TestPage } from '@pages/testPage/TestPage';
import { TradeHousesPage } from '@pages/tradeHousesPage/TradeHousesPage';
import { VendorPage } from '@pages/vendorPage/VendorPage';
import { VendorsPage } from '@pages/vendorsPage/VendorsPage';
import { paths } from '@shared/constants/consts';
import { createBrowserRouter } from 'react-router-dom';
import { SearchPage } from '@pages/searchPage/SearchPage';

export const router = () =>
  createBrowserRouter([
    {
      path: '/',
      element: <Layout />,
      children: [
        {
          path: paths.main,
          element: <MainPage />,
        },
        {
          path: paths.error,
          element: <ErrorPage />,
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
          path: paths.statistics,
          element: <StatisticsPage />,
        },
        {
          path: paths.tradeHouses,
          element: <TradeHousesPage />,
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
          path: paths.exportCaravan,
          element: <ExportCaravanPage />,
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
          path: paths.error,
          element: <ErrorPage />,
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
          path: paths.vendor,
          element: <VendorPage />,
        },
        {
          path: paths.assistForHelpers,
          element: <AssistForHelpersPage />,
        },
        {
          path: paths.news,
          element: <NewsPage />,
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
      ],
    },
  ]);
