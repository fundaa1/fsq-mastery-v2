// This is a mock implementation for demo purposes
// In a real app, this would connect to a backend API

export async function login(email: string, password: string) {
  // Simulate API call
  return new Promise<void>((resolve, reject) => {
    setTimeout(() => {
      // For demo purposes, accept any credentials
      const user = {
        id: "user-1",
        name: "John Doe",
        email,
        role: "user" as const,
      }

      // Store user in localStorage (for demo purposes)
      localStorage.setItem("fsq_user", JSON.stringify(user))
      resolve()
    }, 1000)
  })
}

interface RegisterData {
  name?: string;
  email: string;
  password?: string;
  department?: string;
  organization?: string;
}

export async function register(userData: RegisterData) {
  // Simulate API call
  return new Promise<void>((resolve, reject) => {
    setTimeout(() => {
      // In a real app, we would send the user data to the backend
      resolve()
    }, 1000)
  })
}

export async function logout() {
  // Simulate API call
  return new Promise<void>((resolve, reject) => {
    setTimeout(() => {
      // Remove user from localStorage
      localStorage.removeItem("fsq_user")
      resolve()
    }, 500)
  })
}
