export default function Login() {
return ( <div className="min-h-screen flex items-center justify-center bg-gray-50 py-16 px-4"> <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-10 space-y-6">


    <h2 className="text-3xl font-bold text-center text-blue-900">Login</h2>
    <p className="text-center text-gray-600">
      Welcome back! Please enter your credentials to access your account.
    </p>

    <form className="space-y-5">
      <input 
        className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition" 
        type="email" 
        placeholder="Email" 
      />
      <input 
        className="w-full p-4 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition" 
        type="password" 
        placeholder="Password" 
      />
      <button className="w-full bg-blue-900 text-white py-3 rounded-md font-semibold hover:bg-blue-800 transition">
        Login
      </button>
    </form>

    <p className="text-center text-gray-600">
      Don't have an account?{' '}
      <a href="/signup" className="text-blue-900 font-semibold hover:underline">
        Sign Up
      </a>
    </p>

  </div>
</div>


);
}
