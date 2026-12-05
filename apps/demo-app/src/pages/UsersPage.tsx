import React, { useState } from 'react';
import { DashboardLayout } from '../components/DashboardLayout';

// Icons used in the component
const IconMore = () => <span>⋯</span>;
const IconEdit = () => <span>✏️</span>;
const IconDelete = () => <span>🗑️</span>;

/**
 * User data structure.
 */
interface User {
  /**
   * Unique user identifier.
   */
  id: string;
  /**
   * User's full name.
   */
  name: string;
  /**
   * User's email address.
   */
  email: string;
  /**
   * User's role in the system.
   */
  role: 'Admin' | 'Editor' | 'Viewer' | 'Manager';
  /**
   * Current user status.
   */
  status: 'active' | 'inactive' | 'pending';
  /**
   * Last activity timestamp.
   */
  lastActive: string;
  /**
   * Avatar image URL or emoji.
   */
  avatar: string;
  /**
   * Account creation date.
   */
  signupDate: string;
}

const UserRow: React.FC<{
  user: User;
  onEdit: (user: User) => void;
  onDelete: (user: User) => void;
}> = ({ user, onEdit, onDelete }) => {
  const [showActions, setShowActions] = useState(false);

  const statusColors = {
    active: 'bg-success/10 text-success',
    inactive: 'bg-surface-alt text-text-muted',
    pending: 'bg-warning/10 text-warning',
  };

  const roleColors = {
    Admin: 'bg-error/10 text-error',
    Manager: 'bg-brand/10 text-brand',
    Editor: 'bg-brand/10 text-brand',
    Viewer: 'bg-surface-alt text-text-muted',
  };

  return (
    <tr className="hover:bg-surface-alt transition-colors">
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center">
          <div className="border-border bg-surface-alt text-brand flex h-10 w-10 items-center justify-center rounded-full border font-medium">
            {user.name
              .split(' ')
              .map(n => n.charAt(0))
              .join('')}
          </div>
          <div className="ml-4">
            <div className="text-text text-sm font-medium">{user.name}</div>
            <div className="text-text-muted text-sm">{user.email}</div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span
          className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${roleColors[user.role]}`}
        >
          {user.role}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span
          className={`inline-flex rounded-full px-2 py-1 text-xs font-semibold ${statusColors[user.status]}`}
        >
          {user.status}
        </span>
      </td>
      <td className="text-text-muted px-6 py-4 text-sm whitespace-nowrap">{user.lastActive}</td>
      <td className="text-text-muted px-6 py-4 text-sm whitespace-nowrap">{user.signupDate}</td>
      <td className="px-6 py-4 text-right text-sm font-medium whitespace-nowrap">
        <div className="relative">
          <button
            onClick={() => setShowActions(!showActions)}
            className="rounded-control text-text-muted hover:bg-surface-alt hover:text-text p-2 transition-colors"
            aria-label="User actions"
            title="User actions"
          >
            <IconMore />
          </button>
          {showActions && (
            <div className="rounded-panel border-border shadow-card absolute right-0 z-10 mt-2 w-48 border bg-[var(--card-bg)]">
              <div className="py-1">
                <button
                  onClick={() => {
                    onEdit(user);
                    setShowActions(false);
                  }}
                  className="text-text hover:bg-surface-alt flex w-full items-center gap-2 px-4 py-2 text-left text-sm transition-colors"
                >
                  <IconEdit /> Edit User
                </button>
                <button
                  onClick={() => {
                    onDelete(user);
                    setShowActions(false);
                  }}
                  className="text-error hover:bg-error/10 flex w-full items-center gap-2 px-4 py-2 text-left text-sm transition-colors"
                >
                  <IconDelete /> Delete User
                </button>
              </div>
            </div>
          )}
        </div>
      </td>
    </tr>
  );
};

/**
 * User management page with filtering, search, and role-based actions.
 *
 * Displays user list with status indicators, role management, search and filter
 * capabilities, and bulk action support for admin functions.
 *
 * @returns Users page component
 *
 * @example
 * ```tsx
 * <UsersPage />
 * ```
 */
export const UsersPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const users: User[] = [
    {
      id: '1',
      name: 'John Doe',
      email: 'john@promptspark.com',
      role: 'Admin',
      status: 'active',
      lastActive: '2 minutes ago',
      avatar: 'JD',
      signupDate: '2024-01-15',
    },
    {
      id: '2',
      name: 'Jane Smith',
      email: 'jane@promptspark.com',
      role: 'Manager',
      status: 'active',
      lastActive: '1 hour ago',
      avatar: 'JS',
      signupDate: '2024-01-12',
    },
    {
      id: '3',
      name: 'Mike Johnson',
      email: 'mike@promptspark.com',
      role: 'Editor',
      status: 'inactive',
      lastActive: '2 days ago',
      avatar: 'MJ',
      signupDate: '2024-01-10',
    },
    {
      id: '4',
      name: 'Sarah Wilson',
      email: 'sarah@promptspark.com',
      role: 'Viewer',
      status: 'active',
      lastActive: '5 minutes ago',
      avatar: 'SW',
      signupDate: '2024-01-08',
    },
    {
      id: '5',
      name: 'Alex Chen',
      email: 'alex@promptspark.com',
      role: 'Editor',
      status: 'pending',
      lastActive: 'Never',
      avatar: 'AC',
      signupDate: '2024-01-20',
    },
    {
      id: '6',
      name: 'Emily Davis',
      email: 'emily@promptspark.com',
      role: 'Manager',
      status: 'active',
      lastActive: '30 minutes ago',
      avatar: 'ED',
      signupDate: '2024-01-05',
    },
  ];

  const filteredUsers = users.filter(user => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    const matchesStatus = statusFilter === 'all' || user.status === statusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const handleEditUser = (user: User) => {
    console.warn('Edit user:', user);
    // In a real app, you'd open a modal or navigate to edit page
  };

  const handleDeleteUser = (user: User) => {
    console.warn('Delete user:', user);
    // In a real app, you'd show a confirmation dialog
  };

  const handleInviteUser = () => {
    console.warn('Invite new user');
    // In a real app, you'd open an invite modal
  };

  return (
    <DashboardLayout
      pageTitle="Users"
      pageDescription="Manage team members and their access permissions."
      headerActions={
        <button
          onClick={handleInviteUser}
          className="rounded-control shadow-button bg-[var(--button-primary-bg)] px-4 py-2 text-sm font-medium text-[var(--button-primary-fg)] transition-colors hover:bg-[var(--button-primary-bg-hover)]"
        >
          Invite User
        </button>
      }
    >
      {/* Filters */}
      <div className="rounded-panel border-border shadow-card mb-6 border bg-[var(--card-bg)] p-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div>
            <label htmlFor="search" className="text-text mb-2 block text-sm font-medium">
              Search Users
            </label>
            <input
              id="search"
              type="text"
              placeholder="Search by name or email..."
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              className="rounded-control border-border bg-surface text-text focus:border-brand focus:ring-brand/30 w-full border px-3 py-2 focus:ring-2 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="role-filter" className="text-text mb-2 block text-sm font-medium">
              Filter by Role
            </label>
            <select
              id="role-filter"
              value={roleFilter}
              onChange={e => setRoleFilter(e.target.value)}
              className="rounded-control border-border bg-surface text-text focus:border-brand focus:ring-brand/30 w-full border px-3 py-2 focus:ring-2 focus:outline-none"
            >
              <option value="all">All Roles</option>
              <option value="Admin">Admin</option>
              <option value="Manager">Manager</option>
              <option value="Editor">Editor</option>
              <option value="Viewer">Viewer</option>
            </select>
          </div>

          <div>
            <label htmlFor="status-filter" className="text-text mb-2 block text-sm font-medium">
              Filter by Status
            </label>
            <select
              id="status-filter"
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="rounded-control border-border bg-surface text-text focus:border-brand focus:ring-brand/30 w-full border px-3 py-2 focus:ring-2 focus:outline-none"
            >
              <option value="all">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
          </div>
        </div>
      </div>

      {/* Users Table */}
      <div className="rounded-panel border-border shadow-card overflow-hidden border bg-[var(--card-bg)]">
        <div className="border-border border-b px-6 py-4">
          <div className="flex items-center justify-between">
            <h3 className="text-text text-lg font-semibold">Team Members</h3>
            <span className="text-text-muted text-sm">
              {filteredUsers.length} of {users.length} users
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="divide-border min-w-full divide-y">
            <thead className="bg-surface-alt">
              <tr>
                <th className="text-text-muted px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                  User
                </th>
                <th className="text-text-muted px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                  Role
                </th>
                <th className="text-text-muted px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                  Status
                </th>
                <th className="text-text-muted px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                  Last Active
                </th>
                <th className="text-text-muted px-6 py-3 text-left text-xs font-medium tracking-wider uppercase">
                  Joined
                </th>
                <th className="relative px-6 py-3">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-border bg-surface divide-y">
              {filteredUsers.map(user => (
                <UserRow
                  key={user.id}
                  user={user}
                  onEdit={handleEditUser}
                  onDelete={handleDeleteUser}
                />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
};
