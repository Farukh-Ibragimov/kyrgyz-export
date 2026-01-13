import { Layout } from '@app/layouts/Layout';
import { AboutPage } from '@pages/aboutPage/AboutPage';
import { AcademyPage } from '@pages/academyPage/AcademyPage';
import { AnalyticsPage } from '@pages/analyticsPage/AnalyticsPage';
import { CertificationPage } from '@pages/certificationPage/CertificationPage';
import { ErrorPage } from '@pages/errorPage/ErrorPage';
import { ExportCaravanPage } from '@pages/exportCaravanPage/ExportCaravanPage';
import { FinancialToolsPage } from '@pages/financialToolsPage/FinancialToolsPage';
import { ListExhibitionsPage } from '@pages/list-exhibitions/ListExhibitionsPage';
import { LoadingPage } from '@pages/loadingPage/LoadingPage';
import { MainPage } from '@pages/mainPage/MainPage';
import { PartnersPage } from '@pages/partnersPage/PartnersPage';
import { RexPage } from '@pages/REXPage/RexPage';
import { ServicesPage } from '@pages/servicesPage/ServicesPage';
import { StaffDetailsPage } from '@pages/staffDetailsPage/StaffDetailsPage';
import { StaffPage } from '@pages/staffPage/StaffPage';
import { StatisticsPage } from '@pages/statisticsPage/StatisticsPage';
import { StepsToExportPage } from '@pages/stepsToExportPage/StepsToExportPage';
import { TradeHousesPage } from '@pages/tradeHousesPage/TradeHousesPage';
import { VendorPage } from '@pages/vendorPage/VendorPage';
import { VendorsPage } from '@pages/vendorsPage/VendorsPage';
import { paths } from '@shared/constants/consts';
import { createBrowserRouter } from 'react-router-dom';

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
        // {
        //   path: paths.home,
        //   element: <HomePage />,
        // },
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
      ],
    },
  ]);
