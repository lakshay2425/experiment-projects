import { useQuery } from "@tanstack/react-query"

function App() {
  return (
    <>
      <h1>TanStack Query</h1>
      <User />
    </>
  )
}

function User(){
  // Implement TanStack Query to fetch and display user data here
  // const queryClient = useQueryClient()

  //UserData Query
  const {data, isLoading, isSuccess, isError, error} = useQuery({
    queryKey: ['users'],
    queryFn: fetchUserData,
    onSuccess: (data) => {
      alert('Data fetched successfully!')
      console.log('Data fetched successfully:', data)
    },
    onError: (error) => {
      alert('Error fetching data!')
      console.error('Error fetching data:', error)
    }
  })
  return (
    <>
      <h2>Users Data</h2>
      {isLoading && <p>Loading...</p>}
      {isError && <p>Error: {error.message}</p>}
      {isSuccess && data?.users.map((user) => {
        return (
          <>  
          <div key={user.id}/>
            <p>Name: {user.firstName} {user.lastName}</p>
            <p>Email: {user.email}  </p>
            <p>Age: {user.age}  </p>
          </>
        )
      })}
    </>
  )
}

export default App

async function fetchUserData(){
  const data = await fetch('https://dummyjson.com/users')
  const parsedData = await data.json()
  return parsedData
}
