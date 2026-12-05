import { createBrowserRouter, Navigate } from 'react-router';
import { Root } from './components/Root';
import { LoginScreen } from './screens/LoginScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { RegisterExpenseScreen } from './screens/RegisterExpenseScreen';
import { RegisterIncomeScreen } from './screens/RegisterIncomeScreen';
import { GoalsScreen } from './screens/GoalsScreen';
import { AdminPanelScreen } from './screens/AdminPanelScreen';
import { ProfileScreen } from './screens/ProfileScreen';
import { PaymentMethodsScreen } from './screens/PaymentMethodsScreen';
import { BudgetsScreen } from './screens/BudgetsScreen';
import { HistoryScreen } from './screens/HistoryScreen';
import { NotificationsScreen } from './screens/NotificationsScreen';
import { SecurityScreen } from './screens/SecurityScreen';
import { PremiumScreen } from './screens/PremiumScreen';
import { HelpScreen } from './screens/HelpScreen';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, element: <Navigate to="/login" replace /> },
      { path: 'login', Component: LoginScreen },
      { path: 'dashboard', Component: DashboardScreen },
      { path: 'gastos/nuevo', Component: RegisterExpenseScreen },
      { path: 'ingresos/nuevo', Component: RegisterIncomeScreen },
      { path: 'metas', Component: GoalsScreen },
      { path: 'admin', Component: AdminPanelScreen },
      { path: 'perfil', Component: ProfileScreen },
      { path: 'perfil/pagos', Component: PaymentMethodsScreen },
      { path: 'perfil/presupuestos', Component: BudgetsScreen },
      { path: 'perfil/historial', Component: HistoryScreen },
      { path: 'perfil/notificaciones', Component: NotificationsScreen },
      { path: 'perfil/seguridad', Component: SecurityScreen },
      { path: 'perfil/premium', Component: PremiumScreen },
      { path: 'perfil/ayuda', Component: HelpScreen },
      { path: '*', element: <Navigate to="/login" replace /> },
    ],
  },
]);
