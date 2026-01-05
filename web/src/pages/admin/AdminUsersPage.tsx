import UsersTable from "../../components/lists/UsersList"
import Loader from "../../components/ui/Loader"
import useUsers from "../../hooks/users/useUsers"

export default function AdminUsersPage() {
  const {users , usersLoading } = useUsers({})
 
  if (usersLoading) return <Loader />


  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Liste des utilisateurs ({users.length})  </h1>

      <UsersTable
        users={users}
      />
    </div>
  )
}