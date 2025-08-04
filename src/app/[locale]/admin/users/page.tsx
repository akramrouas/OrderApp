import Link from "@/components/link";
import { buttonVariants } from "@/components/ui/button";
import { Pages, Routes } from "@/constants/enums";
import { Locale } from "@/i18n.config";
import { getUsers } from "../../../server/db/users";
import { Edit, Users, Crown, Shield, Mail, Calendar, MoreVertical } from "lucide-react";
import DeleteUserButton from "./_components/DeleteUserButton";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

async function UsersPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const users = await getUsers();

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getUserRole = (user: any) => {
    // You can customize this based on your user data structure
    return user.role || 'User';
  };

  const getUserStatus = (user: any) => {
    // You can customize this based on your user data structure
    return user.status || 'Active';
  };

  const getStatusColor = (status: string) => {
    return status === 'Active' 
      ? 'bg-emerald-100 text-emerald-800 border-emerald-200' 
      : 'bg-red-100 text-red-800 border-red-200';
  };

  const getRoleIcon = (role: string) => {
    switch (role.toLowerCase()) {
      case 'admin':
        return <Crown className="w-3 h-3" />;
      case 'manager':
        return <Shield className="w-3 h-3" />;
      default:
        return <Users className="w-3 h-3" />;
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/20">
      <section className="section-gap">
        <div className="container mx-auto px-6 py-12">
          {/* Header Section */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-4">
              <div className="p-3 bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl shadow-lg">
                <Users className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-indigo-900 bg-clip-text text-transparent">
                  User Management
                </h1>
                <p className="text-gray-600 text-lg mt-1">
                  Manage and oversee your organization's users
                </p>
              </div>
            </div>
            
            {/* Stats Bar */}
            <div className="flex items-center gap-6 mt-8 p-6 bg-white/70 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium text-gray-700">
                  {users.length} Total Users
                </span>
              </div>
              <div className="w-px h-6 bg-gray-300"></div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-sm font-medium text-gray-700">
                  {users.filter(u => getUserStatus(u) === 'Active').length} Active
                </span>
              </div>
            </div>
          </div>

          {/* Users Grid */}
          <div className="grid gap-6">
            {users.map((user) => (
              <Card key={user.id} className="group hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border-0 bg-white/80 backdrop-blur-sm shadow-lg hover:bg-white/90">
                <CardContent className="p-8">
                  <div className="flex items-center justify-between">
                    {/* User Info Section */}
                    <div className="flex items-center gap-6 flex-1">
                      {/* Avatar */}
                      <div className="relative">
                        <Avatar className="h-16 w-16 ring-4 ring-blue-100 group-hover:ring-blue-200 transition-all duration-300">
                          <AvatarFallback className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white font-bold text-lg">
                            {getInitials(user.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-emerald-500 rounded-full border-2 border-white shadow-sm"></div>
                      </div>

                      {/* User Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-4 mb-3">
                          <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-900 transition-colors duration-300">
                            {user.name}
                          </h3>
                          <div className="flex items-center gap-2">
                            <Badge variant="secondary" className="bg-blue-100 text-blue-800 border-blue-200 font-medium">
                              {getRoleIcon(getUserRole(user))}
                              <span className="ml-1">{getUserRole(user)}</span>
                            </Badge>
                            <Badge className={`${getStatusColor(getUserStatus(user))} border font-medium`}>
                              {getUserStatus(user)}
                            </Badge>
                          </div>
                        </div>
                        
                        <div className="flex items-center text-gray-600 mb-2">
                          <Mail className="w-4 h-4 mr-2 text-gray-400" />
                          <span className="font-medium">{user.email}</span>
                        </div>
                        
                        {user.createdAt && (
                          <div className="flex items-center text-sm text-gray-500">
                            <Calendar className="w-4 h-4 mr-2 text-gray-400" />
                            <span>Joined {new Date(user.createdAt).toLocaleDateString('en-US', { 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Actions Section */}
                    <div className="flex items-center gap-3">
                      {/* Quick Actions */}
                      <div className="hidden md:flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300">
                        <Link
                          href={`/${locale}/${Routes.ADMIN}/${Pages.USERS}/${user.id}/${Pages.EDIT}`}
                          className={`${buttonVariants({ variant: "outline", size: "sm" })} hover:bg-blue-50 hover:border-blue-300 hover:text-blue-700 transition-all duration-200 shadow-sm`}
                        >
                          <Edit className="w-4 h-4 mr-1" />
                          Edit
                        </Link>
                        <DeleteUserButton userId={user.id} />
                      </div>

                      {/* Mobile Dropdown */}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-10 w-10 p-0 hover:bg-gray-100 transition-colors md:opacity-0 md:group-hover:opacity-100">
                            <MoreVertical className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end" className="w-48 shadow-xl border-0 bg-white/95 backdrop-blur-sm">
                          <DropdownMenuItem asChild className="cursor-pointer hover:bg-blue-50 focus:bg-blue-50">
                            <Link href={`/${locale}/${Routes.ADMIN}/${Pages.USERS}/${user.id}/${Pages.EDIT}`}>
                              <Edit className="w-4 h-4 mr-2" />
                              Edit User
                            </Link>
                          </DropdownMenuItem>
                          <DropdownMenuItem className="cursor-pointer text-red-600 hover:bg-red-50 focus:bg-red-50 focus:text-red-600">
                            <DeleteUserButton userId={user.id} />
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>

                  {/* Progress Bar Animation */}
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <div className="w-full bg-gray-200 rounded-full h-1 overflow-hidden">
                      <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Empty State */}
          {users.length === 0 && (
            <Card className="border-0 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardContent className="p-16 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">No users found</h3>
                <p className="text-gray-600 text-lg mb-8 max-w-md mx-auto">
                  Get started by adding your first user to the system.
                </p>
                <Button className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 shadow-lg hover:shadow-xl transition-all duration-200">
                  <Users className="w-4 h-4 mr-2" />
                  Add First User
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </main>
  );
}

export default UsersPage;