"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Mail, Phone, Shield, User, UserCog, Trash2, Search, Filter } from "lucide-react"
import { Input } from "@/components/ui/input"
import { toast } from "sonner"

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  phone: string | null;
  createdAt: string;
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [deletingId, setDeletingId] = useState<string | null>(null)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/auth/users`,
        { withCredentials: true }
      );
      if (response.data.success) {
        setUsers(response.data.data);
      }
    } catch (error) {
      console.error("Failed to fetch users", error)
      toast.error("Failed to load users")
    } finally {
      setIsLoading(false)
    }
  }

  const handleDeleteUser = async (id: string) => {
    setDeletingId(id)
    try {
        await axios.delete(
            `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/auth/users/${id}`,
            { withCredentials: true }
        );
        toast.success("User deleted successfully");
        setUsers(users.filter(user => user.id !== id));
    } catch (error) {
        console.error("Failed to delete user", error);
        toast.error("Failed to delete user");
    } finally {
        setDeletingId(null);
    }
  }

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
            <p className="text-muted-foreground">Manage system access and user roles.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input 
                    placeholder="Search users..." 
                    className="pl-9 w-[250px]" 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>
            <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
            </Button>
          </div>
      </div>
      
      <Card className="border-none shadow-md">
        <CardHeader className="px-6 py-4 border-b">
            <CardTitle>All Users</CardTitle>
            <CardDescription>A list of all registered users including students, instructors, and admins.</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
            <Table>
            <TableHeader className="bg-gray-50/50 dark:bg-gray-900/50">
                <TableRow>
                <TableHead className="pl-6">User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Joined Date</TableHead>
                <TableHead className="text-right pr-6">Actions</TableHead>
                </TableRow>
            </TableHeader>
            <TableBody>
                {isLoading ? (
                <TableRow>
                    <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                        Loading users...
                    </TableCell>
                </TableRow>
                ) : filteredUsers.length === 0 ? (
                <TableRow>
                    <TableCell colSpan={5} className="text-center py-10 text-muted-foreground">
                        No users found matching your search.
                    </TableCell>
                </TableRow>
                ) : (
                filteredUsers.map((user) => (
                    <TableRow key={user.id} className="group hover:bg-gray-50/80 dark:hover:bg-gray-800/50 transition-colors">
                    <TableCell className="pl-6 font-medium">
                        <div className="flex items-center gap-3">
                            <div className={`h-10 w-10 rounded-full flex items-center justify-center text-white font-bold shadow-sm ${
                                user.role === 'ADMIN' ? 'bg-red-500' : 
                                user.role === 'INSTRUCTOR' ? 'bg-indigo-500' : 'bg-emerald-500'
                            }`}>
                                {user.name.charAt(0)}
                            </div>
                            <div className="flex flex-col">
                                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{user.name}</span>
                                <span className="text-xs text-muted-foreground">{user.email}</span>
                            </div>
                        </div>
                    </TableCell>
                    <TableCell>
                        <Badge 
                            variant="secondary"
                            className={`px-2 py-1 gap-1 border ${
                                user.role === 'ADMIN' ? 'bg-red-50 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300' : 
                                user.role === 'INSTRUCTOR' ? 'bg-indigo-50 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300' : 
                                'bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300'
                            }`}
                        >
                            {user.role === 'ADMIN' && <Shield className="h-3 w-3" />}
                            {user.role === 'INSTRUCTOR' && <UserCog className="h-3 w-3" />}
                            {user.role === 'STUDENT' && <User className="h-3 w-3" />}
                            {user.role}
                        </Badge>
                    </TableCell>
                    <TableCell>
                        <div className="flex flex-col gap-1 text-xs text-muted-foreground">
                            {user.phone ? (
                                <div className="flex items-center gap-1.5">
                                    <Phone className="h-3 w-3" /> {user.phone}
                                </div>
                            ) : <span className="italic text-gray-400">No phone</span>}
                        </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                        {new Date(user.createdAt).toLocaleDateString(undefined, {
                            year: 'numeric',
                            month: 'short',
                            day: 'numeric'
                        })}
                    </TableCell>
                    <TableCell className="text-right pr-6">
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button 
                                    variant="ghost" 
                                    size="icon" 
                                    className="text-red-500 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20"
                                    disabled={user.role === 'ADMIN'} // Prevent deleting admins for safety
                                >
                                    <Trash2 className="h-4 w-4" />
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete the user
                                        <span className="font-semibold text-foreground"> {user.name} </span>
                                        and remove their data from our servers.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction 
                                        onClick={() => handleDeleteUser(user.id)}
                                        className="bg-red-600 hover:bg-red-700 text-white"
                                    >
                                        {deletingId === user.id ? "Deleting..." : "Delete User"}
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </TableCell>
                    </TableRow>
                ))
                )}
            </TableBody>
            </Table>
        </CardContent>
      </Card>
    </div>
  )
}
