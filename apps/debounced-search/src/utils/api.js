// Mock user database
const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john.doe@example.com' },
  { id: 2, name: 'Jane Smith', email: 'jane.smith@example.com' },
  { id: 3, name: 'Bob Johnson', email: 'bob.johnson@example.com' },
  { id: 4, name: 'Alice Williams', email: 'alice.williams@example.com' },
  { id: 5, name: 'Charlie Brown', email: 'charlie.brown@example.com' },
  { id: 6, name: 'Diana Prince', email: 'diana.prince@example.com' },
  { id: 7, name: 'Edward Norton', email: 'edward.norton@example.com' },
  { id: 8, name: 'Fiona Apple', email: 'fiona.apple@example.com' },
  { id: 9, name: 'George Martin', email: 'george.martin@example.com' },
  { id: 10, name: 'Hannah Montana', email: 'hannah.montana@example.com' },
  { id: 11, name: 'Ian McKellen', email: 'ian.mckellen@example.com' },
  { id: 12, name: 'Julia Roberts', email: 'julia.roberts@example.com' },
  { id: 13, name: 'Kevin Hart', email: 'kevin.hart@example.com' },
  { id: 14, name: 'Laura Palmer', email: 'laura.palmer@example.com' },
  { id: 15, name: 'Michael Scott', email: 'michael.scott@example.com' },
]

// Simulate API call with delay
export const searchUsers = async (query) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800))
  
  const lowerQuery = query.toLowerCase().trim()
  
  // Filter users by name or email
  const results = mockUsers.filter(user => 
    user.name.toLowerCase().includes(lowerQuery) ||
    user.email.toLowerCase().includes(lowerQuery)
  )
  
  return results
}
