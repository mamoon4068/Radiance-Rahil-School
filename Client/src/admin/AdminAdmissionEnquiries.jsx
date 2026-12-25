
import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import {
  Users,
  RefreshCw,
  Phone,
  ClipboardList,
  LoaderCircle,
  ChevronLeft,
  ChevronRight,
  Trash2,
} from "lucide-react";

import schoolApi from "../services/schoolApi";
import AdminSidebar from "./AdminSidebar";

export default function AdminAdmissionEnquiries() {
  const navigate = useNavigate();

  const [enquiries, setEnquiries] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [refresh, setRefresh] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState("");
  const [actionError, setActionError] = useState("");

  // ========================================
  // FETCH ADMISSION ENQUIRIES
  // ========================================

  useEffect(() => {
    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      navigate("/admin/login", {
        replace: true,
      });
      return;
    }

    const controller = new AbortController();

    const fetchEnquiries = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await schoolApi.get(
          "/admission-enquiries",
          {
            params: { page },

            headers: {
              Authorization: `Bearer ${token}`,
            },

            signal: controller.signal,
          }
        );

        if (controller.signal.aborted) return;

        setEnquiries(
          response.data.enquiries || []
        );

        setTotal(response.data.total || 0);

        setTotalPages(
          response.data.totalPages || 1
        );

      } catch (error) {
        if (controller.signal.aborted) return;

        setEnquiries([]);

        if (error.response?.status === 401) {
          sessionStorage.removeItem("adminToken");

          navigate("/admin/login", {
            replace: true,
            state: { from: "/admin/admissionenquiries" },
          });

          return;
        }

        setError(
          error.response?.data?.message ||
          "Unable to fetch admission enquiries"
        );

      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchEnquiries();

    return () => controller.abort();

  }, [navigate, page, refresh]);

  const handleDelete = async (item) => {
    const confirmed = window.confirm(
      `Delete the admission enquiry for ${item.studentName}?`
    );

    if (!confirmed) return;

    const token = sessionStorage.getItem("adminToken");
    if (!token) {
      navigate("/admin/login", {
        replace: true,
        state: { from: "/admin/admissionenquiries" },
      });
      return;
    }

    try {
      setDeletingId(item._id);
      setActionError("");

      await schoolApi.delete(`/admission-enquiries/${item._id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (enquiries.length === 1 && page > 1) {
        setPage((currentPage) => currentPage - 1);
      } else {
        setRefresh((current) => current + 1);
      }
    } catch (deleteError) {
      if (deleteError.response?.status === 401) {
        sessionStorage.removeItem("adminToken");
        navigate("/admin/login", {
          replace: true,
          state: { from: "/admin/admissionenquiries" },
        });
        return;
      }

      setActionError(
        deleteError.response?.data?.message ||
          "Unable to delete this admission enquiry. Please try again."
      );
    } finally {
      setDeletingId("");
    }
  };

  // ========================================
  // FORMAT DATE
  // ========================================

  const formatDate = (date) => {
    if (!date) return "-";

    return new Date(date).toLocaleString("en-IN", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  // ========================================
  // ADMIN UI
  // ========================================

  return (
    <main className="min-h-screen bg-slate-100 text-[#0B2340] lg:flex">
      <AdminSidebar />
      <section className="min-h-screen min-w-0 flex-1 bg-slate-50 p-4 sm:p-6">

      {/* Page Heading */}

      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Admission Enquiries
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            View and manage student admission requests.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setRefresh((prev) => prev + 1)}
          disabled={loading}
          className="flex items-center gap-1.5 rounded-lg bg-[#F2A900] px-4 py-2 text-[13px] font-semibold text-black transition hover:bg-[#D99500] disabled:opacity-50"
        >
          <RefreshCw
            size={18}
            className={loading ? "animate-spin" : ""}
          />

          Refresh
        </button>

      </div>

      {actionError && (
        <p role="alert" className="mb-4 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
          {actionError}
        </p>
      )}

      {/* Total Enquiries Card */}

      <div className="mb-6 max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

        <div className="flex items-center justify-between">

          <div>
            <p className="text-sm font-medium text-slate-500">
              Total Admission Enquiries
            </p>

            <h2 className="mt-2 text-4xl font-bold text-slate-900">
              {total}
            </h2>
          </div>

          <div className="rounded-xl bg-[#FFF4D6] p-4">
            <Users
              size={28}
              className="text-[#D99500]"
            />
          </div>

        </div>

      </div>

      {/* Enquiry Table */}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

        <div className="flex items-center gap-2 border-b border-slate-200 p-5">

          <ClipboardList
            size={22}
            className="text-[#F2A900]"
          />

          <h2 className="text-lg font-semibold text-slate-900">
            All Admission Enquiries
          </h2>

        </div>

        {/* Loading State */}

        {loading ? (

          <div className="flex flex-col items-center justify-center py-20">

            <LoaderCircle
              size={32}
              className="animate-spin text-[#F2A900]"
            />

            <p className="mt-3 text-sm text-slate-500">
              Loading admission enquiries...
            </p>

          </div>

        ) : error ? (

          /* Error State */

          <div className="p-10 text-center">

            <p className="text-sm font-medium text-red-600">
              {error}
            </p>

            <button
              onClick={() => setRefresh((prev) => prev + 1)}
              className="text-sm mt-4 rounded-lg bg-[#F2A900] px-4 py-1.5 font-medium text-black"
            >
              Try Again
            </button>

          </div>

        ) : enquiries.length === 0 ? (

          /* Empty State */

          <div className="flex flex-col items-center justify-center py-20">

            <ClipboardList
              size={45}
              className="text-slate-300"
            />

            <h3 className="mt-4 font-semibold text-slate-700">
              No Admission Enquiries Found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              New admission enquiries will appear here.
            </p>

          </div>

        ) : (

          /* Table Data */

          <div className="overflow-x-auto">

            <table className="w-full whitespace-nowrap text-left text-sm">

              <thead className="bg-slate-100 text-slate-700">

                <tr>
                  <th className="px-5 py-4">
                    S.No.
                  </th>

                  <th className="px-5 py-4">
                    Student Name
                  </th>

                  <th className="px-5 py-4">
                    Class Required
                  </th>

                  <th className="px-5 py-4">
                    Parent Name
                  </th>

                  <th className="px-5 py-4">
                    Phone Number
                  </th>

                  <th className="px-5 py-4">
                    Submitted On
                  </th>

                  <th className="px-5 py-4">
                    Action
                  </th>
                </tr>

              </thead>

              <tbody>

                {enquiries.map((item, index) => (

                  <tr
                    key={item._id}
                    className="border-b border-slate-100 transition hover:bg-slate-50"
                  >

                    <td className="px-5 py-4 text-slate-500">
                      {(page - 1) * 50 + index + 1}
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-900">
                      {item.studentName}
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full bg-[#FFF4D6] px-3 py-1 text-xs font-semibold text-[#A66D00]">
                        {item.gradeRequired}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-slate-600">
                      {item.parentName}
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      {item.phoneNumber}
                    </td>

                    <td className="px-5 py-4 text-slate-500">
                      {formatDate(item.createdAt)}
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <a
                          href={`tel:${item.phoneNumber}`}
                          className="btn-link inline-flex items-center gap-1.5 rounded-lg bg-green-50 px-2.5 py-1.5 text-[13px] font-medium text-green-700 hover:bg-green-100"
                        >
                          <Phone size={16} />
                          Call
                        </a>
                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          disabled={Boolean(deletingId)}
                          aria-label={`Delete enquiry for ${item.studentName}`}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-red-50 px-2.5 py-1.5 text-[13px] font-medium text-red-700 transition hover:bg-red-100 disabled:cursor-wait disabled:opacity-60"
                        >
                          {deletingId === item._id ? (
                            <LoaderCircle size={16} className="animate-spin" />
                          ) : (
                            <Trash2 size={16} />
                          )}
                          Delete
                        </button>
                      </div>
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

        {/* Pagination */}

        {!loading && !error && total > 0 && (

          <div className="flex items-center justify-between gap-3 border-t border-slate-200 p-4">

            <button
              type="button"
              disabled={page <= 1}
              onClick={() => setPage((prev) => prev - 1)}
              className="flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[13px] disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <p className="text-sm text-slate-600">
              Page {page} of {totalPages}
            </p>

            <button
              type="button"
              disabled={page >= totalPages}
              onClick={() => setPage((prev) => prev + 1)}
              className="flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-[13px] disabled:opacity-40"
            >
              Next
              <ChevronRight size={16} />
            </button>

          </div>

        )}

      </div>

      </section>
    </main>
  );
}
