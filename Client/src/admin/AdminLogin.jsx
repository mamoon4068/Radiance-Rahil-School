


import { useState } from "react";

import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  ShieldCheck,
  Eye,
  EyeOff,
  ArrowLeft,
  ClipboardList,
} from "lucide-react";

import schoolApi from "../services/schoolApi";

// ============================================
// INITIAL FORM DATA
// ============================================

const initialFormData = {
  email: "",
  password: "",
};

// ============================================
// COMMON INPUT STYLE
// ============================================

const inputStyle =
  "mt-2 w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-[#F4BD50]";

// ============================================
// ADMIN LOGIN COMPONENT
// ============================================

const AdminLogin = () => {
  const navigate = useNavigate();
  const { state } = useLocation();

  // ==========================================
  // STATE MANAGEMENT
  // ==========================================

  const [formData, setFormData] = useState({
    ...initialFormData,
  });

  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  // ==========================================
  // HANDLE INPUT CHANGES
  // ==========================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value,
    }));
  };

  // ==========================================
  // SHOW / HIDE PASSWORD
  // ==========================================

  const togglePasswordVisibility = () => {
    setShowPassword((previousState) => !previousState);
  };

  // ==========================================
  // HANDLE ADMIN LOGIN
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      // Send login credentials to backend

      const { data } = await schoolApi.post(
        "/admin/login",
        formData
      );

      if (typeof data?.token !== "string" || !data.token) {
        throw new Error("Invalid login response");
      }

      // Store JWT token in session storage

      sessionStorage.setItem(
        "adminToken",
        data.token
      );

      // Redirect to admin dashboard

      const destination = ["/admin/admissionenquiries", "/admin/ticker"].includes(state?.from)
        ? state.from
        : "/admin/notices-events";

      navigate(destination, { replace: true });

    } catch (error) {

      // Handle login or server errors

      setError(
        error.response?.data?.message ||
          "Unable to connect to server"
      );

    } finally {

      setLoading(false);

    }
  };

  // ==========================================
  // ADMIN LOGIN UI
  // ==========================================

  return (
    <main className="grid min-h-screen place-items-center bg-slate-100 p-5 text-[#0B2340]">

      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-7 shadow-lg sm:p-9">

        {/* ====================================
            BACK TO WEBSITE
        ==================================== */}

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-sm text-slate-500"
        >
          <ArrowLeft size={16} />

          Back to website
        </Link>


        {/*   Admission Equirey Navlist*/}


<NavLink to="/admin/admissionenquiries">
  <ClipboardList size={20} />
  <span>Admission Enquiries</span>
</NavLink>
  

        {/* ====================================
            ADMIN LOGIN HEADING
        ==================================== */}

        <div className="mt-6 text-center">

          <ShieldCheck
            size={36}
            className="mx-auto text-[#A97500]"
          />

          <h1 className="mt-4 text-3xl font-bold">
            Admin Login
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Radiance Rahil International School
          </p>

        </div>

        {/* ====================================
            ADMIN LOGIN FORM
        ==================================== */}

        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5"
        >

          {/* ==================================
              EMAIL INPUT
          ================================== */}

          <label className="block text-sm font-semibold">

            Email

            <input
              type="email"
              name="email"
              autoComplete="username"
              value={formData.email}
              onChange={handleChange}
              className={inputStyle}
              required
            />

          </label>

          {/* ==================================
              PASSWORD INPUT
          ================================== */}

          <label className="block text-sm font-semibold">

            Password

            <div className="relative">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                autoComplete="current-password"
                value={formData.password}
                onChange={handleChange}
                className={`${inputStyle} pr-12`}
                required
              />

              {/* Show / Hide Password Button */}

              <button
                type="button"

                aria-label={
                  showPassword
                    ? "Hide password"
                    : "Show password"
                }

                onClick={togglePasswordVisibility}

                className="text-sm absolute right-4 top-5"
              >
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}

              </button>

            </div>

          </label>

          {/* ==================================
              ERROR MESSAGE
          ================================== */}

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          {/* ==================================
              LOGIN BUTTON
          ================================== */}

          <button
            type="submit"
            disabled={loading}
            className="text-sm w-full rounded-xl bg-[#0B2340] py-2 font-semibold text-white hover:bg-[#173A60] disabled:opacity-50"
          >
            {loading
              ? "Signing in..."
              : "Login to Dashboard"}
          </button>

        </form>

      </section>

    </main>
  );
};

export default AdminLogin;
