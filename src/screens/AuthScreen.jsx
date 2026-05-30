// Screen 1 — Login page.
// What this screen does:
//   1. Shows the FuelUp logo + tagline
//   2. Collects email and password
//   3. On submit, will call POST /api/auth/login (stubbed for now)
//   4. On success, calls onLoginSuccess() which App.jsx uses to navigate to map
//
// Props:
//   onLoginSuccess → function — called after successful login

// import { useState } from "react";
// import { Mail, Lock, Zap } from "lucide-react";
// import Button from "../components/Button";
// import Input from "../components/Input";
// import useAppStore from "../store/useAppStore";

// export default function AuthScreen({ onLoginSuccess }) {
//   // Controlled form state
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   // We'll use setUser later when real auth is connected
//   const setUser = useAppStore((s) => s.setUser);

//   async function handleLogin() {
//     // Basic validation
//     if (!email || !password) {
//       setError("Please fill in both fields.");
//       return;
//     }
//     if (!email.includes("@")) {
//       setError("Enter a valid email address.");
//       return;
//     }

//     setError("");
//     setLoading(true);

//     // STUB: simulates a network request (remove when real API is ready)
//     // On Day 7 replace this block with: const user = await loginUser(email, password)
//     await new Promise((resolve) => setTimeout(resolve, 1500));
//     setUser({ id: "user-001", name: "Oluwaseun", email, fuel_points: 1250 });
//     setLoading(false);

//     // Tell App.jsx to navigate to the map
//     onLoginSuccess();
//   }

//   return (
//     <div className="min-h-screen bg-bg-base flex flex-col items-center justify-between px-6 py-10">

//       {/* TOP SECTION — Logo + tagline */}
//       <div className="flex-1 flex flex-col items-center justify-center gap-3 w-full">

//         {/* Logo icon in rounded square */}
//         <div className="relative mb-2">
//           {/* Outer glow ring */}
//           <div className="absolute inset-0 rounded-full bg-accent/20 blur-xl scale-150" />
//           <div className="relative w-20 h-20 rounded-2xl bg-white flex items-center justify-center shadow-lg">
//             {/* Lightning bolt SVG — matches your design */}
//             <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
//               <path
//                 d="M13 2L4.5 13.5H12L11 22L19.5 10.5H12L13 2Z"
//                 fill="#0066FF"
//                 stroke="#0066FF"
//                 strokeWidth="1"
//                 strokeLinejoin="round"
//               />
//             </svg>
//             {/* <Zap size={40} className="text-accent" fill="#0066FF" /> */}
//           </div>
//         </div>

//         <h1 className="text-2xl font-bold text-text-primary text-center">
//           Fuel your journey, faster
//         </h1>
//         <p className="text-text-secondary text-sm text-center">
//           Access real-time fuel data across Nigeria.
//         </p>

//         {/* FORM SECTION */}
//         <form
//           onSubmit={(e) => {
//             e.preventDefault(); // stops browser page refresh
//             handleLogin();
//           }}
//           className="w-full mt-8 flex flex-col gap-4"
//         >
//           <Input
//             label="Email Address"
//             id="email"
//             name="email"
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//             icon={Mail}
//             placeholder="e.g. driver@fuelup.ng"
//           />
//           <Input
//             label="Secure Password"
//             id="password"
//             name="password"
//             type="password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//             icon={Lock}
//           />

//           <button type="button" className="self-end text-sm text-accent">
//             Forgot Password?
//           </button>

//           {error && (
//             <p className="text-status-chaos text-sm text-center">{error}</p>
//           )}

//           <Button
//             fullWidth
//             size="lg"
//             loading={loading}
//             type="submit"        // change this from default to submit
//           >
//             Login to Map →
//           </Button>

//           <p className="text-text-secondary text-sm text-center">
//             New to FuelUp?{" "}
//             <button type="button" className="text-accent underline font-medium">
//               Create Account
//             </button>
//           </p>
//         </form>
//       </div>

//       {/* BOTTOM SECTION — Badges */}
//       <div className="flex flex-col items-center gap-3 w-full">
//         <div className="border border-border rounded-full px-4 py-1.5">
//           <span className="text-xs font-semibold tracking-widest text-text-secondary uppercase">
//             Operational in Nigeria
//           </span>
//         </div>

//         <div className="flex flex-col items-center gap-1">
//           <span className="text-xs text-text-secondary uppercase tracking-widest">
//             Powered by
//           </span>
//           <div className="flex items-center gap-2">
//             <div className="w-6 h-6 rounded-full bg-white" />
//             <span className="text-sm font-semibold text-text-primary">
//               interswitch
//             </span>
//           </div>
//         </div>
//       </div>

//     </div>
//   );
// }
import { useState } from "react";
import { Mail, Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";        
import Button from "../components/Button";
import Input from "../components/Input";
import useAppStore from "../store/useAppStore";

export default function AuthScreen() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const setUser = useAppStore((s) => s.setUser);
  const navigate = useNavigate();                       

  async function handleLogin() {
    if (!email || !password) {
      setError("Please fill in both fields.");
      return;
    }
    if (!email.includes("@")) {
      setError("Enter a valid email address.");
      return;
    }

    setError("");
    setLoading(true);

    // STUB — replace with real API call on Day 7
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setUser({ id: "user-001", name: "Oluwaseun", email, fuel_points: 1250 });
    setLoading(false);

    navigate("/map");
  }

  return (
    <div className="min-h-screen bg-bg-base flex flex-col items-center justify-between px-6 py-10">

      {/* TOP SECTION — Logo + tagline */}
      <div className="flex-1 flex flex-col items-center justify-center gap-3 w-full">

        {/* Logo icon in rounded square */}
        <div className="relative mb-2">
          {/* Outer glow ring */}
          <div className="absolute inset-0 rounded-full bg-accent/20 blur-xl scale-150" />
          <div className="relative w-20 h-20 rounded-2xl bg-white flex items-center justify-center shadow-lg">
            {/* Lightning bolt SVG — matches your design */}
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path
                d="M13 2L4.5 13.5H12L11 22L19.5 10.5H12L13 2Z"
                fill="#0066FF"
                stroke="#0066FF"
                strokeWidth="1"
                strokeLinejoin="round"
              />
            </svg>
            {/* <Zap size={40} className="text-accent" fill="#0066FF" /> */}
          </div>
        </div>

        <h1 className="text-2xl font-bold text-text-primary text-center">
          Fuel your journey, faster
        </h1>
        <p className="text-text-secondary text-sm text-center">
          Access real-time fuel data across Nigeria.
        </p>

        {/* FORM SECTION */}
        <form
          onSubmit={(e) => {
            e.preventDefault(); // stops browser page refresh
            handleLogin();
          }}
          className="w-full mt-8 flex flex-col gap-4"
        >
          <Input
            label="Email Address"
            id="email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            icon={Mail}
            placeholder="e.g. driver@fuelup.ng"
          />
          <Input
            label="Secure Password"
            id="password"
            name="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            icon={Lock}
          />

          <button type="button" className="self-end text-sm text-accent">
            Forgot Password?
          </button>

          {error && (
            <p className="text-status-chaos text-sm text-center">{error}</p>
          )}

          <Button
            fullWidth
            size="lg"
            loading={loading}
            type="submit"        // change this from default to submit
          >
            Login to Map →
          </Button>

          <p className="text-text-secondary text-sm text-center">
            New to FuelUp?{" "}
            <button type="button" className="text-accent underline font-medium">
              Create Account
            </button>
          </p>
        </form>
      </div>

      {/* BOTTOM SECTION — Badges */}
      <div className="flex flex-col items-center gap-3 w-full">
        <div className="border border-border rounded-full px-4 py-1.5">
          <span className="text-xs font-semibold tracking-widest text-text-secondary uppercase">
            Operational in Nigeria
          </span>
        </div>

        <div className="flex flex-col items-center gap-1">
          <span className="text-xs text-text-secondary uppercase tracking-widest">
            Powered by
          </span>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-white" />
            <span className="text-sm font-semibold text-text-primary">
              interswitch
            </span>
          </div>
        </div>
      </div>

    </div>
  );
  // ... rest of the JSX stays exactly the same
  // Just remove onLoginSuccess from the function signature above
  // and the onClick becomes navigate("/map") via handleLogin
}