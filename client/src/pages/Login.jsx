import { useLoginUserMutation, useRegisterUserMutation } from "@/features/api/authApi";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const Login = () => {
    const [state, setState] = useState("login");
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();
    


  const [registerUser, {data: registerData, error: registerError, isLoading: registerIsLoding, isSuccess: registerIsSuccess}] = useRegisterUserMutation()
  const [loginUser, {data: loginData, error: loginError, isLoading: loginIsLoding, isSuccess: loginIsSuccess}] = useLoginUserMutation()


  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload
    
    const inputData = state === "register"
    ? { name, email, password }
    : { email, password };  
    const action = state === "register" ? registerUser : loginUser;
    await action(inputData);
};

useEffect(() => {
  if(registerIsSuccess && registerData) {
    toast.success(registerData.message || "Registration successful");
  }
  if(registerError) {
    const errorMessage = registerError?.data?.message || "Registration failed";
    toast.error(errorMessage);
  }
  if(loginIsSuccess && loginData) {
    toast.success(loginData.message || "Login successful");
    navigate("/");
  }
    if(loginError) {
        const errorMessage = loginError?.data?.message || "Login failed";
        toast.error(errorMessage);
    }
}, [loginIsLoding, registerIsLoding, loginData, registerData, loginError])

    return (
      <div className="h-screen w-full flex items-center justify-center bg-gray-100">
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] text-gray-500 rounded-lg shadow-xl border border-gray-200 bg-white">
            <p className="text-2xl font-medium m-auto">
                <span className="text-indigo-500">User</span> {state === "login" ? "Login" : "Sign Up"}
            </p>
            {state === "register" && (
                <div className="w-full">
                    <p>Name</p>
                    <input onChange={(e) => setName(e.target.value)} value={name} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500" type="text" required />
                </div>
            )}
            <div className="w-full ">
                <p>Email</p>
                <input onChange={(e) => setEmail(e.target.value)} value={email} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500" type="email" required />
            </div>
            <div className="w-full ">
                <p>Password</p>
                <input onChange={(e) => setPassword(e.target.value)} value={password} placeholder="type here" className="border border-gray-200 rounded w-full p-2 mt-1 outline-indigo-500" type="password" required />
            </div>
            {state === "register" ? (
                <p>
                    Already have account? <span onClick={() => setState("login")} className="text-indigo-500 cursor-pointer">click here</span>
                </p>
            ) : (
                <p>
                    Create an account? <span onClick={() => setState("register")} className="text-indigo-500 cursor-pointer">click here</span>
                </p>
            )}
            <button className="bg-indigo-500 hover:bg-indigo-600 transition-all text-white w-full py-2 rounded-md cursor-pointer">
                {state === "register" ? "Create Account" : "Login"}
            </button>
        </form>
        </div>
    );
};

export default Login;