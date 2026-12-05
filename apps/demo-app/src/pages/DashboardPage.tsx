import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DashboardLayout } from '../components/DashboardLayout';

// Icons (using Unicode symbols for simplicity - in a real app you'd use a proper icon library)
const IconArrowUp = () => <span className="text-data-viz-2">↗</span>;
const IconArrowDown = () => <span className="text-destructive">↘</span>;

/**
 * Stat card component properties.
 */
interface StatCardProps {
  /**
   * Card title.
   */
  title: string;
  value: string;
  change: string;
  trend: 'up' | 'down';
  isLoading?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, change, trend, isLoading = false }) => {
  if (isLoading) {
    return (
      <div className="rounded-panel border-border shadow-card border bg-[var(--card-bg)] p-6">
        <div className="animate-pulse">
          <div className="bg-surface-alt mb-4 h-4 w-1/2 rounded"></div>
          <div className="bg-surface-alt mb-2 h-8 w-3/4 rounded"></div>
          <div className="bg-surface-alt h-3 w-1/3 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-panel border-border shadow-card border bg-[var(--card-bg)] p-6 transition-all duration-200 hover:shadow-lg">
      <h3 className="text-text-muted mb-2 text-sm font-medium">{title}</h3>
      <div className="flex items-end justify-between">
        <p className="text-text text-3xl font-bold">{value}</p>
        <div className="flex items-center gap-1">
          {trend === 'up' ? <IconArrowUp /> : <IconArrowDown />}
          <span
            className={`text-sm font-medium ${
              trend === 'up' ? 'text-data-viz-2' : 'text-destructive'
            }`}
          >
            {change}
          </span>
        </div>
      </div>
    </div>
  );
};

interface Transaction {
  id: string;
  customer: string;
  amount: string;
  status: 'completed' | 'pending' | 'failed';
  date: string;
}

const TransactionRow: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
  const statusColors = {
    completed: 'bg-data-viz-2/10 text-data-viz-2',
    pending: 'bg-data-viz-3/10 text-data-viz-3',
    failed: 'bg-destructive/10 text-destructive',
  };

  return (
    <tr className="hover:bg-surface-alt transition-colors">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="border-border bg-surface-alt text-text flex h-8 w-8 items-center justify-center rounded-full border text-sm font-medium">
            {transaction.customer.charAt(0).toUpperCase()}
          </div>
          <div className="ml-3">
            <p className="text-text text-sm font-medium">{transaction.customer}</p>
            <p className="text-text-muted text-sm">ID: {transaction.id}</p>
          </div>
        </div>
      </td>
      <td className="text-text px-6 py-4 text-sm font-medium whitespace-nowrap">
        {transaction.amount}
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span
          className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusColors[transaction.status]}`}
        >
          {transaction.status}
        </span>
      </td>
      <td className="text-text-muted px-6 py-4 text-sm whitespace-nowrap">{transaction.date}</td>
    </tr>
  );
};

const ActivityItem: React.FC<{ activity: { user: string; action: string; time: string } }> = ({
  activity,
}) => (
  <div className="rounded-panel hover:bg-surface-alt flex items-start gap-3 p-3 transition-colors">
    <div className="border-border bg-surface-alt text-brand flex h-8 w-8 items-center justify-center rounded-full border text-sm font-medium">
      {activity.user.charAt(0).toUpperCase()}
    </div>
    <div className="min-w-0 flex-1">
      <p className="text-text text-sm">
        <span className="font-medium">{activity.user}</span> {activity.action}
      </p>
      <p className="text-text-muted text-xs">{activity.time}</p>
    </div>
  </div>
);

/**
 * Dashboard page with metrics, transactions, and activity tracking.
 *
 * Full-featured SaaS dashboard displaying key statistics, recent transactions,
 * activity feed, and quick actions. Demonstrates responsive layout and data visualization.
 *
 * @returns Dashboard page component
 *
 * @example
 * ```tsx
 * <DashboardPage />
 * ```
 */
export const DashboardPage: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false);

  const stats = [
    { title: 'Total Revenue', value: '$847,291', change: '+12.5%', trend: 'up' as const },
    { title: 'Active Users', value: '23,847', change: '+8.2%', trend: 'up' as const },
    { title: 'Conversion Rate', value: '3.24%', change: '-2.1%', trend: 'down' as const },
    { title: 'Monthly Growth', value: '18.9%', change: '+5.4%', trend: 'up' as const },
  ];

  const transactions: Transaction[] = [
    {
      id: 'TXN-001',
      customer: 'Alice Johnson',
      amount: '$2,450.00',
      status: 'completed',
      date: '2024-01-15',
    },
    {
      id: 'TXN-002',
      customer: 'Bob Smith',
      amount: '$1,250.00',
      status: 'pending',
      date: '2024-01-15',
    },
    {
      id: 'TXN-003',
      customer: 'Carol Davis',
      amount: '$3,750.00',
      status: 'completed',
      date: '2024-01-14',
    },
    {
      id: 'TXN-004',
      customer: 'David Wilson',
      amount: '$890.00',
      status: 'failed',
      date: '2024-01-14',
    },
    {
      id: 'TXN-005',
      customer: 'Emma Brown',
      amount: '$5,200.00',
      status: 'completed',
      date: '2024-01-13',
    },
  ];

  const activities = [
    { user: 'John Doe', action: 'created a new campaign', time: '2 minutes ago' },
    { user: 'Jane Smith', action: 'updated user profile', time: '5 minutes ago' },
    { user: 'Mike Johnson', action: 'completed onboarding', time: '10 minutes ago' },
    { user: 'Sarah Wilson', action: 'upgraded to Pro plan', time: '15 minutes ago' },
    { user: 'Tom Davis', action: 'exported analytics report', time: '20 minutes ago' },
  ];

  const users = [
    { name: 'Alex Chen', role: 'Admin', status: 'online' },
    { name: 'Maria Garcia', role: 'Editor', status: 'away' },
    { name: 'James Liu', role: 'Viewer', status: 'offline' },
    { name: 'Emily Taylor', role: 'Admin', status: 'online' },
  ];

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  const headerActions = (
    <button
      onClick={handleRefresh}
      className="bg-brand hover:bg-brand-hover rounded-lg px-4 py-2 font-medium text-white transition-colors duration-200"
      disabled={isLoading}
    >
      {isLoading ? 'Refreshing...' : 'Refresh Data'}
    </button>
  );

  return (
    <DashboardLayout
      pageTitle="TailwindSpark Dashboard"
      pageDescription="Welcome to the TailwindSpark SaaS dashboard demo. Explore modern UI patterns and responsive design components."
      headerActions={headerActions}
    >
      {/* Back to Demos Link */}
      <div className="p-6 pb-0">
        <Link
          to="/demos"
          className="text-brand hover:text-brand-hover mb-6 inline-flex items-center text-sm font-medium transition-colors"
        >
          <svg className="mr-2 h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Demos Overview
        </Link>
      </div>

      <div className="p-6">
        {/* Stats Grid */}
        <div className="mb-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              trend={stat.trend}
              isLoading={isLoading}
            />
          ))}
        </div>

        {/* Revenue Chart */}
        <div className="mb-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="border-secondary-200 dark:border-secondary-700 dark:bg-secondary-800 rounded-xl border bg-white p-6 shadow-sm lg:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-text text-lg font-semibold">Revenue Trend</h3>
              <div className="flex items-center gap-2">
                <span className="bg-brand h-3 w-3 rounded-full"></span>
                <span className="text-text-muted text-sm">This Month</span>
              </div>
            </div>
            <div className="flex h-64 items-end justify-between gap-2">
              {/* Simple bar chart representation */}
              {[
                { height: 'h-40', percent: '65%' },
                { height: 'h-52', percent: '85%' },
                { height: 'h-28', percent: '45%' },
                { height: 'h-48', percent: '75%' },
                { height: 'h-56', percent: '90%' },
                { height: 'h-32', percent: '55%' },
                { height: 'h-48', percent: '80%' },
                { height: 'h-60', percent: '95%' },
                { height: 'h-44', percent: '70%' },
                { height: 'h-36', percent: '60%' },
                { height: 'h-52', percent: '85%' },
                { height: 'h-64', percent: '100%' },
              ].map((bar, index) => (
                <div
                  key={index}
                  className={`from-brand to-brand/70 hover:from-brand-hover hover:to-brand flex-1 rounded-t-sm bg-gradient-to-t transition-all duration-300 ${bar.height}`}
                  title={bar.percent}
                />
              ))}
            </div>
            <div className="text-text-muted mt-4 flex justify-between text-xs">
              <span>Jan</span>
              <span>Feb</span>
              <span>Mar</span>
              <span>Apr</span>
              <span>May</span>
              <span>Jun</span>
              <span>Jul</span>
              <span>Aug</span>
              <span>Sep</span>
              <span>Oct</span>
              <span>Nov</span>
              <span>Dec</span>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="border-border bg-surface rounded-xl border p-6 shadow-sm">
            <h3 className="text-text mb-4 text-lg font-semibold">Quick Stats</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-text-muted text-sm">Today's Revenue</span>
                <span className="text-text text-sm font-medium">$12,450</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted text-sm">New Signups</span>
                <span className="text-text text-sm font-medium">127</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted text-sm">Active Sessions</span>
                <span className="text-text text-sm font-medium">1,847</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-text-muted text-sm">Bounce Rate</span>
                <span className="text-text text-sm font-medium">2.4%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Transactions Table */}
        <div className="border-border bg-surface mb-8 overflow-hidden rounded-xl border shadow-sm">
          <div className="border-border border-b px-6 py-4">
            <h3 className="text-text text-lg font-semibold">Recent Transactions</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="divide-border min-w-full divide-y">
              <thead className="bg-surface-alt">
                <tr>
                  <th className="text-text-muted px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                    Customer
                  </th>
                  <th className="text-text-muted px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                    Amount
                  </th>
                  <th className="text-text-muted px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                    Status
                  </th>
                  <th className="text-text-muted px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="divide-border bg-surface divide-y">
                {transactions.map(transaction => (
                  <TransactionRow key={transaction.id} transaction={transaction} />
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Feed + User List */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Activity Feed */}
          <div className="border-border bg-surface rounded-xl border p-6 shadow-sm">
            <h3 className="text-text mb-4 text-lg font-semibold">Recent Activity</h3>
            <div className="space-y-1">
              {activities.map((activity, index) => (
                <ActivityItem key={index} activity={activity} />
              ))}
            </div>
          </div>

          {/* User List */}
          <div className="border-border bg-surface rounded-xl border p-6 shadow-sm">
            <h3 className="text-text mb-4 text-lg font-semibold">Team Members</h3>
            <div className="space-y-3">
              {users.map((user, index) => (
                <div
                  key={index}
                  className="rounded-panel hover:bg-surface-alt flex items-center justify-between p-3 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="border-border bg-surface-alt text-brand flex h-8 w-8 items-center justify-center rounded-full border text-sm font-medium">
                      {user.name
                        .split(' ')
                        .map(n => n.charAt(0))
                        .join('')}
                    </div>
                    <div>
                      <p className="text-text text-sm font-medium">{user.name}</p>
                      <p className="text-text-muted text-xs">{user.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div
                      className={`h-2 w-2 rounded-full ${
                        user.status === 'online'
                          ? 'bg-data-viz-2'
                          : user.status === 'away'
                            ? 'bg-data-viz-3'
                            : 'bg-surface-hover'
                      }`}
                    ></div>
                    <span className="text-text-muted text-xs capitalize">{user.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};
