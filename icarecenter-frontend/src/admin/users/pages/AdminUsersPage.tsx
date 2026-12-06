import {
  Eye,
  EyeOff,
  Loader2,
  Pencil,
  Search,
  Shield,
  ShieldAlert,
  Trash2,
  UserCog,
  UserPlus,
  Users,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { AdminPageHeader } from "@/admin/components/AdminPageHeader";
import { AdminStatCard } from "@/admin/components/AdminStatCard";
import { DashboardSkeleton } from "@/admin/components/DashboardSkeleton";
import { usersService } from "@/domains/auth/api/user-roles.api";
import { adminService } from "@/domains/auth/api/users.api";
import { useAuth } from "@/domains/auth/hooks/useAuth";
import { supabase } from "@/infrastructure/supabase/client";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/shared/components/ui/alert-dialog";
import { Avatar, AvatarFallback } from "@/shared/components/ui/avatar";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/shared/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/shared/components/ui/dialog";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/shared/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/shared/components/ui/table";

interface UserProfile {
  id: string;
  email: string | null;
  full_name: string | null;
  created_at: string;
  role: "admin" | "moderator" | "user" | null;
}

type RoleFilter = "all" | "admin" | "moderator" | "user";

function getUserInitials(name: string | null, email: string | null): string {
  const source = name?.trim() || email?.split("@")[0] || "U";
  const parts = source.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function AdminUsersPage() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState<UserProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<UserProfile | null>(null);
  const [deleteUser, setDeleteUser] = useState<UserProfile | null>(null);

  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");

  // Form state
  const [newUserEmail, setNewUserEmail] = useState("");
  const [newUserPassword, setNewUserPassword] = useState("");
  const [newUserName, setNewUserName] = useState("");
  const [newUserRole, setNewUserRole] = useState<
    "admin" | "moderator" | "user"
  >("user");

  // Edit Form state
  const [editName, setEditName] = useState("");
  const [editRole, setEditRole] = useState<"admin" | "moderator" | "user">(
    "user"
  );

  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showNewUserPassword, setShowNewUserPassword] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const mergedUsers = await adminService.getAllUsersWithRoles();

      mergedUsers.sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
      );

      setUsers(mergedUsers);
    } catch {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);

    try {
      const { data, error: fnError } = await supabase.functions.invoke(
        "create-user",
        {
          body: {
            email: newUserEmail,
            password: newUserPassword,
            full_name: newUserName,
            role: newUserRole,
          },
        }
      );

      if (fnError) throw fnError;
      if (data?.warning) toast.warning(data.warning);

      toast.success("User created successfully");
      setIsCreateOpen(false);
      resetForm();
      fetchUsers();
    } catch {
      toast.error("Failed to create user. Please try again.");
    } finally {
      setIsCreating(false);
    }
  };

  const handleEditClick = (user: UserProfile) => {
    setEditingUser(user);
    setEditName(user.full_name || "");
    setEditRole(user.role || "user");
    setIsEditOpen(true);
  };

  const handleUpdateUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUser) return;

    setIsUpdating(true);
    try {
      await adminService.updateUserProfile(editingUser.id, editName);

      if (editRole !== editingUser.role) {
        if (editRole === "user") {
          await usersService.deleteUserRole(editingUser.id);
        } else {
          await usersService.updateUserRole({
            user_id: editingUser.id,
            role: editRole,
          });
        }
      }

      toast.success("User updated successfully");
      setIsEditOpen(false);
      setEditingUser(null);
      fetchUsers();
    } catch {
      toast.error("Failed to update user. Please try again.");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteClick = (user: UserProfile) => {
    setDeleteUser(user);
  };

  const handleConfirmDelete = async () => {
    if (!deleteUser) return;

    setIsDeleting(true);
    try {
      await usersService.deleteUser({
        target_user_id: deleteUser.id,
      });

      toast.success("User deleted successfully");
      setDeleteUser(null);
      fetchUsers();
    } catch {
      toast.error("Failed to delete user. Please try again.");
    } finally {
      setIsDeleting(false);
    }
  };

  const resetForm = () => {
    setNewUserEmail("");
    setNewUserPassword("");
    setNewUserName("");
    setNewUserRole("user");
  };

  const getRoleBadge = (role: string | null) => {
    switch (role) {
      case "admin":
        return (
          <Badge
            className="gap-1 rounded-full border-rose-200 bg-rose-50 text-rose-700"
            variant="outline"
          >
            <ShieldAlert className="h-3 w-3" />
            Admin
          </Badge>
        );
      case "moderator":
        return (
          <Badge
            className="gap-1 rounded-full border-sky-200 bg-sky-50 text-sky-700"
            variant="outline"
          >
            <Shield className="h-3 w-3" />
            Moderator
          </Badge>
        );
      default:
        return (
          <Badge className="rounded-full" variant="secondary">
            User
          </Badge>
        );
    }
  };

  const filteredUsers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return users.filter((u) => {
      const normalizedRole = u.role || "user";
      const matchesRole =
        roleFilter === "all" || normalizedRole === roleFilter;
      const matchesSearch =
        !q ||
        (u.full_name?.toLowerCase().includes(q) ?? false) ||
        (u.email?.toLowerCase().includes(q) ?? false);
      return matchesRole && matchesSearch;
    });
  }, [users, searchQuery, roleFilter]);

  const adminCount = users.filter((u) => u.role === "admin").length;
  const modCount = users.filter((u) => u.role === "moderator").length;
  const memberCount = users.filter((u) => !u.role || u.role === "user").length;

  if (loading) {
    return <DashboardSkeleton cards={4} rows={2} />;
  }

  return (
    <div className="space-y-6 pb-6">
      <AdminPageHeader
        actions={
          <Dialog onOpenChange={setIsCreateOpen} open={isCreateOpen}>
            <DialogTrigger asChild>
              <Button className="w-full sm:w-auto">
                <UserPlus className="mr-2 h-4 w-4" />
                Add User
              </Button>
            </DialogTrigger>
            <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-xl">
              <DialogHeader>
                <DialogTitle className="font-display text-xl">
                  Add New User
                </DialogTitle>
              </DialogHeader>
              <form className="space-y-4 pt-1" onSubmit={handleCreateUser}>
                <div className="space-y-1.5">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    onChange={(e) => setNewUserName(e.target.value)}
                    required
                    value={newUserName}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    onChange={(e) => setNewUserEmail(e.target.value)}
                    required
                    type="email"
                    value={newUserEmail}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="password">Password</Label>
                  <div className="relative">
                    <Input
                      className="pr-10"
                      id="password"
                      minLength={6}
                      onChange={(e) => setNewUserPassword(e.target.value)}
                      required
                      type={showNewUserPassword ? "text" : "password"}
                      value={newUserPassword}
                    />
                    <button
                      aria-label={
                        showNewUserPassword ? "Hide password" : "Show password"
                      }
                      className="absolute top-1/2 right-3 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
                      onClick={() =>
                        setShowNewUserPassword(!showNewUserPassword)
                      }
                      type="button"
                    >
                      {showNewUserPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="role">Role</Label>
                  <Select
                    onValueChange={(value: "admin" | "moderator" | "user") =>
                      setNewUserRole(value)
                    }
                    value={newUserRole}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="user">User</SelectItem>
                      <SelectItem value="moderator">Moderator</SelectItem>
                      <SelectItem value="admin">Admin</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="flex justify-end pt-2">
                  <Button
                    className="w-full sm:w-auto"
                    disabled={isCreating}
                    type="submit"
                  >
                    {isCreating && (
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    )}
                    Create User
                  </Button>
                </div>
              </form>
            </DialogContent>
          </Dialog>
        }
        badge={`${users.length} accounts`}
        description="Manage church staff, moderators, and member account permissions."
        icon={UserCog}
        title="Users & Roles"
      />

      {/* Role Summary Cards */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <AdminStatCard
          icon={Users}
          title="Total Accounts"
          tone="primary"
          value={users.length}
        />
        <AdminStatCard
          icon={ShieldAlert}
          title="Admins"
          tone="rose"
          value={adminCount}
        />
        <AdminStatCard
          icon={Shield}
          title="Moderators"
          tone="sky"
          value={modCount}
        />
        <AdminStatCard
          icon={UserCog}
          title="Standard Users"
          tone="emerald"
          value={memberCount}
        />
      </div>

      {/* Filter & Search Toolbar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(["all", "admin", "moderator", "user"] as const).map((role) => (
            <Button
              className="h-8 rounded-full px-3 text-xs capitalize"
              key={role}
              onClick={() => setRoleFilter(role)}
              size="sm"
              variant={roleFilter === role ? "default" : "outline"}
            >
              {role}
            </Button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            className="h-9 bg-card pl-9 text-sm"
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search name or email..."
            value={searchQuery}
          />
        </div>
      </div>

      {/* Edit User Dialog */}
      <Dialog onOpenChange={setIsEditOpen} open={isEditOpen}>
        <DialogContent className="w-[calc(100%-2rem)] max-w-md rounded-xl">
          <DialogHeader>
            <DialogTitle className="font-display text-xl">Edit User</DialogTitle>
          </DialogHeader>
          <form className="space-y-4 pt-1" onSubmit={handleUpdateUser}>
            <div className="space-y-1.5">
              <Label htmlFor="edit-email">Email</Label>
              <Input
                className="bg-muted"
                disabled
                id="edit-email"
                type="email"
                value={editingUser?.email || ""}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-name">Full Name</Label>
              <Input
                id="edit-name"
                onChange={(e) => setEditName(e.target.value)}
                required
                value={editName}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-role">Role</Label>
              <Select
                onValueChange={(value: "admin" | "moderator" | "user") =>
                  setEditRole(value)
                }
                value={editRole}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="user">User</SelectItem>
                  <SelectItem value="moderator">Moderator</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end pt-2">
              <Button
                className="w-full sm:w-auto"
                disabled={isUpdating}
                type="submit"
              >
                {isUpdating && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                Save Changes
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Alert */}
      <AlertDialog
        onOpenChange={(open) => !open && setDeleteUser(null)}
        open={!!deleteUser}
      >
        <AlertDialogContent className="w-[calc(100%-2rem)] max-w-md rounded-xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the
              user account for{" "}
              <span className="font-semibold text-foreground">
                {deleteUser?.email}
              </span>{" "}
              and remove their data from the servers.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={isDeleting}
              onClick={(e) => {
                e.preventDefault();
                handleConfirmDelete();
              }}
            >
              {isDeleting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Delete User
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <Card className="border-border/70 shadow-xs">
        <CardHeader className="pb-3">
          <CardTitle className="font-display text-lg">
            All Accounts ({filteredUsers.length})
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Desktop Table */}
          <div className="hidden md:block">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Joined</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8 border border-primary/15">
                          <AvatarFallback className="bg-primary/10 font-medium text-primary text-xs">
                            {getUserInitials(user.full_name, user.email)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium">
                          {user.full_name || "N/A"}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {user.email}
                    </TableCell>
                    <TableCell>{getRoleBadge(user.role)}</TableCell>
                    <TableCell className="text-muted-foreground tabular-nums">
                      {new Date(user.created_at).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="space-x-1 text-right">
                      <Button
                        aria-label={`Edit ${user.email || "user"}`}
                        disabled={user.id === currentUser?.id}
                        onClick={() => handleEditClick(user)}
                        size="icon"
                        title={
                          user.id === currentUser?.id
                            ? "Cannot edit your own role here"
                            : "Edit user"
                        }
                        variant="ghost"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        aria-label={`Delete ${user.email || "user"}`}
                        className="text-destructive hover:bg-destructive/10 hover:text-destructive"
                        disabled={user.id === currentUser?.id}
                        onClick={() => handleDeleteClick(user)}
                        size="icon"
                        title={
                          user.id === currentUser?.id
                            ? "Cannot delete yourself"
                            : "Delete user"
                        }
                        variant="ghost"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {filteredUsers.length === 0 && (
                  <TableRow>
                    <TableCell
                      className="py-10 text-center text-muted-foreground"
                      colSpan={5}
                    >
                      No users found
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* Mobile Card List */}
          <div className="space-y-3 md:hidden">
            {filteredUsers.map((user) => (
              <div
                className="flex items-start justify-between gap-3 rounded-xl border border-border/70 bg-muted/20 p-3.5"
                key={user.id}
              >
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <Avatar className="h-9 w-9 shrink-0 border border-primary/15">
                    <AvatarFallback className="bg-primary/10 font-medium text-primary text-xs">
                      {getUserInitials(user.full_name, user.email)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="truncate font-medium text-sm">
                      {user.full_name || "N/A"}
                    </p>
                    <p className="truncate text-muted-foreground text-xs">
                      {user.email}
                    </p>
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                      {getRoleBadge(user.role)}
                      <span className="text-[11px] text-muted-foreground tabular-nums">
                        Joined {new Date(user.created_at).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button
                    aria-label={`Edit ${user.email || "user"}`}
                    className="h-8 w-8"
                    disabled={user.id === currentUser?.id}
                    onClick={() => handleEditClick(user)}
                    size="icon"
                    variant="ghost"
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    aria-label={`Delete ${user.email || "user"}`}
                    className="h-8 w-8 text-destructive hover:bg-destructive/10 hover:text-destructive"
                    disabled={user.id === currentUser?.id}
                    onClick={() => handleDeleteClick(user)}
                    size="icon"
                    variant="ghost"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
            {filteredUsers.length === 0 && (
              <p className="py-8 text-center text-muted-foreground text-sm">
                No users found
              </p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
