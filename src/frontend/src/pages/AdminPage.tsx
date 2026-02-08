import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { useGetAdminMetrics, useGetCallerUserRole } from '@/hooks/useQueries';
import { UserRole } from '../backend';
import { DollarSign, Users, TrendingUp, Shield } from 'lucide-react';

export default function AdminPage() {
  const navigate = useNavigate();
  const { identity, loginStatus, login, clear } = useInternetIdentity();
  const [showAccessDenied, setShowAccessDenied] = useState(false);

  const { data: userRole, isLoading: roleLoading, isFetched: roleFetched } = useGetCallerUserRole();
  const { data: metrics, isLoading: metricsLoading, error: metricsError } = useGetAdminMetrics();

  const isAuthenticated = !!identity;
  const isAdmin = userRole === UserRole.admin;
  const isLoggingIn = loginStatus === 'logging-in';

  useEffect(() => {
    if (roleFetched && !roleLoading && !isAdmin && isAuthenticated) {
      setShowAccessDenied(true);
    }
  }, [roleFetched, roleLoading, isAdmin, isAuthenticated]);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      console.error('Login error:', error);
    }
  };

  const handleLogout = async () => {
    await clear();
    navigate({ to: '/' });
  };

  const handleBackToHome = () => {
    navigate({ to: '/' });
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                <Shield className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-2xl">Admin Access Required</CardTitle>
              <CardDescription>
                Please log in to access the admin dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button
                onClick={handleLogin}
                disabled={isLoggingIn}
                className="w-full"
                size="lg"
              >
                {isLoggingIn ? 'Logging in...' : 'Login with Internet Identity'}
              </Button>
              <Button
                onClick={handleBackToHome}
                variant="outline"
                className="w-full"
              >
                Back to Home
              </Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  if (roleLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <Skeleton className="h-8 w-48 mx-auto" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-12 w-full" />
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  if (showAccessDenied || !isAdmin) {
    return (
      <div className="flex min-h-screen flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center p-4">
          <Card className="w-full max-w-md border-destructive">
            <CardHeader className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-destructive/10">
                <Shield className="h-8 w-8 text-destructive" />
              </div>
              <CardTitle className="text-2xl text-destructive">Access Denied</CardTitle>
              <CardDescription>
                You do not have permission to access the admin dashboard
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <Alert variant="destructive">
                <AlertDescription>
                  Only administrators can access this area. Please contact your system administrator if you believe this is an error.
                </AlertDescription>
              </Alert>
              <div className="flex gap-2">
                <Button
                  onClick={handleBackToHome}
                  variant="outline"
                  className="flex-1"
                >
                  Back to Home
                </Button>
                <Button
                  onClick={handleLogout}
                  variant="destructive"
                  className="flex-1"
                >
                  Logout
                </Button>
              </div>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
            <p className="text-muted-foreground mt-1">
              Monitor key metrics and application statistics
            </p>
          </div>
          <div className="flex gap-2">
            <Button onClick={handleBackToHome} variant="outline">
              Back to Home
            </Button>
            <Button onClick={handleLogout} variant="secondary">
              Logout
            </Button>
          </div>
        </div>

        {metricsError && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>
              Failed to load metrics. Please try refreshing the page.
            </AlertDescription>
          </Alert>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Total Users Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Users</CardTitle>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-500/10">
                <Users className="h-5 w-5 text-blue-500" />
              </div>
            </CardHeader>
            <CardContent>
              {metricsLoading ? (
                <Skeleton className="h-10 w-24" />
              ) : (
                <>
                  <div className="text-3xl font-bold">
                    {metrics?.totalUsers?.toString() || '0'}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Registered users in the system
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          {/* Total Revenue Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-500/10">
                <DollarSign className="h-5 w-5 text-green-500" />
              </div>
            </CardHeader>
            <CardContent>
              {metricsLoading ? (
                <Skeleton className="h-10 w-32" />
              ) : (
                <>
                  <div className="text-3xl font-bold">
                    ${metrics?.totalRevenue?.toFixed(2) || '0.00'}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Total revenue generated
                  </p>
                </>
              )}
            </CardContent>
          </Card>

          {/* Revenue Per User Card */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Revenue Per User</CardTitle>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-500/10">
                <TrendingUp className="h-5 w-5 text-purple-500" />
              </div>
            </CardHeader>
            <CardContent>
              {metricsLoading ? (
                <Skeleton className="h-10 w-32" />
              ) : (
                <>
                  <div className="text-3xl font-bold">
                    ${metrics?.revenuePerUser?.toFixed(2) || '0.00'}
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Average revenue per user
                  </p>
                </>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Additional Info Section */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Dashboard Information</CardTitle>
            <CardDescription>
              Real-time statistics and metrics for the RealLife Dare application
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              <p className="text-muted-foreground">
                • All metrics are updated in real-time from the backend
              </p>
              <p className="text-muted-foreground">
                • Revenue per user is calculated as: Total Revenue ÷ Total Users
              </p>
              <p className="text-muted-foreground">
                • Only administrators have access to this dashboard
              </p>
            </div>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  );
}
