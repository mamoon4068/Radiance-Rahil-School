
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  CalendarDays,
  BellRing,
  ShieldCheck,
  LogOut,
  Pencil,
  Trash2,
  Plus,
  LayoutDashboard,
  Globe,
  ClipboardList,
  Megaphone,
  RefreshCw,
} from "lucide-react";

import schoolApi, {
  adminHeaders,
} from "../services/schoolApi";

// ============================================
// INITIAL FORM DATA
// ============================================

const initialFormData = {
  type: "event",
  title: "",
  description: "",
  date: "",
  category: "General",
  location: "School Campus",
  isPublished: true,
};

// ============================================
// COMMON INPUT STYLE
// ============================================

const inputStyle =
  "mt-2 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm outline-none focus:border-[#F4BD50]";

// ============================================
// SIDEBAR NAVIGATION
// ============================================

const sidebarLinks = [
  {
    value: "all",
    label: "All Updates",
    icon: LayoutDashboard,
  },
  {
    value: "event",
    label: "Events",
    icon: CalendarDays,
  },
  {
    value: "notice",
    label: "Notices",
    icon: BellRing,
  },
];

// ============================================
// MAIN COMPONENT
// ============================================

const ManageNoticesEvents = () => {
  const navigate = useNavigate();
  const formRef = useRef(null);

  // ==========================================
  // STATE MANAGEMENT
  // ==========================================

  const [announcements, setAnnouncements] = useState([]);

  const [formData, setFormData] = useState({
    ...initialFormData,
  });

  const [editId, setEditId] = useState(null);
  const [filter, setFilter] = useState("all");

  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // ==========================================
  // ADMIN LOGOUT
  // ==========================================

  const handleLogout = useCallback(() => {
    sessionStorage.removeItem("adminToken");

    navigate("/admin/login", {
      replace: true,
    });
  }, [navigate]);

  // ==========================================
  // API ERROR HANDLING
  // ==========================================

  const handleError = useCallback(
    (error) => {
      const status = error.response?.status;

      if (status === 401 || status === 403) {
        handleLogout();
      } else {
        setError(
          error.response?.data?.message ||
            "Unable to complete request"
        );
      }
    },
    [handleLogout]
  );

  // ==========================================
  // FETCH ALL EVENTS & NOTICES
  // ==========================================

  const fetchAnnouncements = useCallback(async () => {
    try {
      const { data } = await schoolApi.get(
        "/announcements/admin",
        adminHeaders()
      );

      setAnnouncements(data);
    } catch (error) {
      handleError(error);
    } finally {
      setLoading(false);
    }
  }, [handleError]);

  // ==========================================
  // CHECK ADMIN AUTHENTICATION
  // ==========================================

  useEffect(() => {
    const token = sessionStorage.getItem("adminToken");

    if (!token) {
      handleLogout();
    } else {
      fetchAnnouncements();
    }
  }, [fetchAnnouncements, handleLogout]);

  // ==========================================
  // HANDLE FORM INPUT CHANGES
  // ==========================================

  const handleChange = (e) => {
    const {
      name,
      value,
      type,
      checked,
    } = e.target;

    setFormData((previousData) => ({
      ...previousData,

      [name]:
        type === "checkbox"
          ? checked
          : value,
    }));
  };

  // ==========================================
  // RESET FORM
  // ==========================================

  const resetForm = () => {
    setFormData({
      ...initialFormData,
    });

    setEditId(null);
  };

  // ==========================================
  // CREATE OR UPDATE ANNOUNCEMENT
  // ==========================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    setBusy(true);
    setError("");
    setMessage("");

    try {
      if (editId) {
        // Update existing event or notice

        await schoolApi.patch(
          `/announcements/${editId}`,
          formData,
          adminHeaders()
        );

        setMessage("Announcement updated");
      } else {
        // Create new event or notice

        await schoolApi.post(
          "/announcements",
          formData,
          adminHeaders()
        );

        setMessage("Announcement created");
      }

      resetForm();

      await fetchAnnouncements();
    } catch (error) {
      handleError(error);
    } finally {
      setBusy(false);
    }
  };

  // ==========================================
  // EDIT ANNOUNCEMENT
  // ==========================================

  const handleEdit = (announcement) => {
    setEditId(announcement._id);

    setFormData({
      type:
        announcement.type ??
        initialFormData.type,

      title:
        announcement.title ??
        initialFormData.title,

      description:
        announcement.description ??
        initialFormData.description,

      date:
        announcement.date ??
        initialFormData.date,

      category:
        announcement.category ??
        initialFormData.category,

      location:
        announcement.location ??
        initialFormData.location,

      isPublished:
        announcement.isPublished ??
        initialFormData.isPublished,
    });

    // Scroll to announcement form

    formRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  // ==========================================
  // DELETE ANNOUNCEMENT
  // ==========================================

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Delete this announcement permanently?"
    );

    if (!confirmed) return;

    setBusy(true);
    setError("");
    setMessage("");

    try {
      await schoolApi.delete(
        `/announcements/${id}`,
        adminHeaders()
      );

      if (editId === id) {
        resetForm();
      }

      setMessage("Announcement deleted");

      await fetchAnnouncements();
    } catch (error) {
      handleError(error);
    } finally {
      setBusy(false);
    }
  };

  // ==========================================
  // PUBLISH OR UNPUBLISH ANNOUNCEMENT
  // ==========================================

  const handleTogglePublish = async (announcement) => {
    setBusy(true);
    setError("");
    setMessage("");

    const newStatus = !announcement.isPublished;

    try {
      await schoolApi.patch(
        `/announcements/${announcement._id}`,

        {
          isPublished: newStatus,
        },

        adminHeaders()
      );

      // Update form status if editing same record

      if (editId === announcement._id) {
        setFormData((previousData) => ({
          ...previousData,
          isPublished: newStatus,
        }));
      }

      setMessage("Publication status updated");

      await fetchAnnouncements();
    } catch (error) {
      handleError(error);
    } finally {
      setBusy(false);
    }
  };

  // ==========================================
  // SYNC INDIAN CALENDAR EVENTS
  // ==========================================

  const handleSyncIndianCalendar = async () => {
    setBusy(true);
    setError("");
    setMessage("");

    try {
      const { data } = await schoolApi.post(
        "/announcements/admin/sync-indian-calendar",
        {},
        adminHeaders()
      );

      setMessage(data.message || "Indian calendar synced");
      await fetchAnnouncements();
    } catch (error) {
      handleError(error);
    } finally {
      setBusy(false);
    }
  };

  const handleSyncBiharCalendar = async () => {
    setBusy(true);
    setError("");
    setMessage("");

    try {
      const { data } = await schoolApi.post(
        "/announcements/admin/sync-bihar-calendar",
        {},
        adminHeaders()
      );

      setMessage(data.message || "Bihar calendar synced");
      await fetchAnnouncements();
    } catch (error) {
      handleError(error);
    } finally {
      setBusy(false);
    }
  };

  // ==========================================
  // FILTER EVENTS & NOTICES
  // ==========================================

  const filteredAnnouncements = announcements.filter(
    (announcement) => {
      return (
        filter === "all" ||
        announcement.type === filter
      );
    }
  );

  // ==========================================
  // DASHBOARD STATISTICS
  // ==========================================

  const statistics = [
    {
      label: "Total Updates",
      count: announcements.length,
      icon: LayoutDashboard,
    },

    {
      label: "Events",

      count: announcements.filter(
        (announcement) =>
          announcement.type === "event"
      ).length,

      icon: CalendarDays,
    },

    {
      label: "Notices",

      count: announcements.filter(
        (announcement) =>
          announcement.type === "notice"
      ).length,

      icon: BellRing,
    },
  ];

  // ==========================================
  // TABLE HEADINGS
  // ==========================================

  const tableHeadings = [
    "Title",
    "Type",
    "Date",
    "Status",
    "Actions",
  ];

  return (
    <main className="min-h-screen bg-slate-100 text-[#0B2340] lg:flex">

      {/* ======================================
          ADMIN SIDEBAR
      ====================================== */}

      <aside className="bg-[#0B2340] p-5 text-white lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0">

        {/* Admin Logo & School Name */}

        <div className="flex items-center gap-3">

          <ShieldCheck
            className="text-[#F4BD50]"
            size={30}
          />

          <div>
            <h1 className="font-bold">
              School Admin
            </h1>

            <p className="text-xs text-slate-300">
              Radiance Rahil
            </p>
          </div>

        </div>

        {/* Sidebar Navigation */}

        <nav className="mt-7 flex flex-wrap gap-2 lg:flex-col">

          {sidebarLinks.map((link) => {
            const Icon = link.icon;

            return (
              <button
                key={link.value}
                type="button"

                onClick={() =>
                  setFilter(link.value)
                }

                className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-left text-[13px] ${
                  filter === link.value
                    ? "bg-[#F4BD50] text-[#0B2340]"
                    : "hover:bg-white/10"
                }`}
              >
                <Icon size={18} />

                {link.label}
              </button>
            );
          })}

          <Link
            to="/admin/admissionenquiries"
            className="btn-link flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] hover:bg-white/10"
          >
            <ClipboardList size={18} />
            Admission Enquiries
          </Link>

          <Link
            to="/admin/ticker"
            className="btn-link flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] hover:bg-white/10"
          >
            <Megaphone size={18} />
            Ticker Bar
          </Link>

          {/* View Website */}

          <Link
            to="/notices&Event"
            className="btn-link flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] hover:bg-white/10"
          >
            <Globe size={18} />

            View website
          </Link>

          {/* Logout Button */}

          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-[13px] hover:bg-white/10"
          >
            <LogOut size={18} />

            Logout
          </button>

        </nav>
      </aside>

      {/* ======================================
          MAIN DASHBOARD CONTENT
      ====================================== */}

      <div className="min-w-0 flex-1 p-5 md:p-8">

        {/* Dashboard Heading */}

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold">
              Manage Notices & Events
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Create, edit, publish and delete school updates.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleSyncBiharCalendar}
              disabled={busy}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#0B2340] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#173D69] disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw size={16} className={busy ? "animate-spin" : ""} />
              Sync Bihar Calendar
            </button>

            <button
              type="button"
              onClick={handleSyncIndianCalendar}
              disabled={busy}
              className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#0B2340] px-4 py-2 text-sm font-semibold text-[#0B2340] transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <RefreshCw size={16} className={busy ? "animate-spin" : ""} />
              Sync Indian Calendar
            </button>
          </div>
        </div>

        {/* ====================================
            STATISTICS CARDS
        ==================================== */}

        <div className="my-6 grid gap-4 sm:grid-cols-3">

          {statistics.map((statistic) => {
            const Icon = statistic.icon;

            return (
              <div
                key={statistic.label}
                className="flex items-center gap-4 rounded-xl border border-slate-200 bg-white p-5"
              >
                <Icon
                  size={26}
                  className="text-[#A97500]"
                />

                <div>
                  <p className="text-sm text-slate-500">
                    {statistic.label}
                  </p>

                  <p className="text-2xl font-bold">
                    {loading
                      ? "—"
                      : statistic.count}
                  </p>
                </div>

              </div>
            );
          })}

        </div>

        {/* ====================================
            ERROR MESSAGE
        ==================================== */}

        {error && (
          <p
            role="alert"
            className="mb-4 rounded-lg bg-red-50 p-4 text-red-700"
          >
            {error}
          </p>
        )}

        {/* ====================================
            SUCCESS MESSAGE
        ==================================== */}

        {message && (
          <p
            role="status"
            className="mb-4 rounded-lg bg-green-50 p-4 text-green-700"
          >
            {message}
          </p>
        )}

        {/* ====================================
            CREATE & EDIT ANNOUNCEMENT FORM
        ==================================== */}

        <section
          ref={formRef}
          className="rounded-xl border border-slate-200 bg-white p-5 md:p-7"
        >
          <h3 className="text-xl font-bold">
            {editId
              ? "Edit Announcement"
              : "Create Announcement"}
          </h3>

          <form
            onSubmit={handleSubmit}
            className="mt-5 grid gap-5 md:grid-cols-2"
          >

            {/* Announcement Type */}

            <label className="text-sm font-medium">

              Type

              <select
                className={inputStyle}
                name="type"
                value={formData.type}
                onChange={handleChange}
              >
                <option value="event">
                  Event
                </option>

                <option value="notice">
                  Notice
                </option>
              </select>

            </label>

            {/* Event / Publication Date */}

            <label className="text-sm font-medium">

              {formData.type === "event"
                ? "Event date"
                : "Publication date"}

              <input
                className={inputStyle}
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                required
              />

            </label>

            {/* Announcement Title */}

            <label className="text-sm font-medium md:col-span-2">

              Title

              <input
                className={inputStyle}
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                maxLength={150}
              />

            </label>

            {/* Category */}

            <label className="text-sm font-medium">

              Category

              <input
                className={inputStyle}
                name="category"
                value={formData.category}
                onChange={handleChange}
                maxLength={80}
              />

            </label>

            {/* Event Location */}

            {formData.type === "event" && (
              <label className="text-sm font-medium">

                Location

                <input
                  className={inputStyle}
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  maxLength={150}
                />

              </label>
            )}

            {/* Announcement Description */}

            <label className="text-sm font-medium md:col-span-2">

              Description

              <textarea
                className={inputStyle}
                rows={4}
                name="description"
                value={formData.description}
                onChange={handleChange}
                required
                maxLength={2000}
              />

            </label>

            {/* Publication Status */}

            <label className="flex items-center gap-2 text-sm md:col-span-2">

              <input
                type="checkbox"
                name="isPublished"
                checked={formData.isPublished}
                onChange={handleChange}
              />

              Publish on school website

            </label>

            {/* ==================================
                FORM ACTION BUTTONS
            ================================== */}

            <div className="flex flex-wrap gap-3 md:col-span-2">

              {/* Submit Button */}

              <button
                type="submit"
                disabled={busy || loading}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B2340] px-4 py-2 text-[13px] font-semibold text-white disabled:opacity-50"
              >
                <Plus size={17} />

                {busy
                  ? "Saving..."
                  : editId
                    ? "Update Announcement"
                    : "Create Announcement"}
              </button>

              {/* Cancel Edit Button */}

              {editId && (
                <button
                  type="button"
                  onClick={resetForm}
                  disabled={busy}
                  className="rounded-lg border border-slate-300 px-4 py-2 text-[13px]"
                >
                  Cancel
                </button>
              )}

            </div>

          </form>
        </section>

        {/* ====================================
            MANAGE EVENTS & NOTICES TABLE
        ==================================== */}

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-5 md:p-7">

          {/* Table Heading */}

          <h3 className="text-xl font-bold">

            {filter === "all"
              ? "All Updates"
              : filter === "event"
                ? "Events"
                : "Notices"}

          </h3>

          {/* Loading State */}

          {loading ? (
            <p className="mt-4 text-sm">
              Loading...
            </p>

          ) : filteredAnnouncements.length === 0 ? (

            /* Empty State */

            <p className="mt-4 text-sm text-slate-500">
              No records found.
            </p>

          ) : (

            /* Announcements Table */

            <div className="mt-4 overflow-x-auto">

              <table className="w-full min-w-162.5 text-left text-sm">

                {/* Table Header */}

                <thead className="bg-[#0B2340] text-white">

                  <tr>
                    {tableHeadings.map((heading) => (
                      <th
                        key={heading}
                        className="p-3"
                      >
                        {heading}
                      </th>
                    ))}
                  </tr>

                </thead>

                {/* Table Body */}

                <tbody>

                  {filteredAnnouncements.map(
                    (announcement) => (
                      <tr
                        key={announcement._id}
                        className="border-b border-slate-100"
                      >

                        {/* Title */}

                        <td className="p-3 font-medium">
                          {announcement.title}
                          {announcement.source && announcement.source !== "admin" && (
                            <span className="ml-2 rounded-full bg-blue-50 px-2 py-0.5 text-[10px] font-semibold text-blue-700">
                              {announcement.source === "bihar-calendar"
                                ? "Bihar calendar"
                                : "Indian calendar"}
                            </span>
                          )}
                        </td>

                        {/* Type */}

                        <td className="p-3 capitalize">
                          {announcement.type}
                        </td>

                        {/* Date */}

                        <td className="p-3">
                          {announcement.date}
                        </td>

                        {/* Publication Status */}

                        <td className="p-3">

                          <button
                            disabled={busy}

                            onClick={() =>
                              handleTogglePublish(
                                announcement
                              )
                            }

                            title="Change publication status"

                            className={`rounded-full px-2.5 py-1 text-xs ${
                              announcement.isPublished
                                ? "bg-green-100 text-green-800"
                                : "bg-slate-100 text-slate-600"
                            }`}
                          >
                            {announcement.isPublished
                              ? "Published"
                              : "Draft"}
                          </button>

                        </td>

                        {/* Action Buttons */}

                        <td className="p-3">

                          <div className="flex gap-2">

                            {/* Edit Button */}

                            <button
                              disabled={busy}

                              onClick={() =>
                                handleEdit(announcement)
                              }

                              aria-label={`Edit ${announcement.title}`}

                              className="text-sm rounded-lg bg-blue-50 p-1.5 text-blue-700"
                            >
                              <Pencil size={17} />
                            </button>

                            {/* Delete Button */}

                            <button
                              disabled={busy}

                              onClick={() =>
                                handleDelete(
                                  announcement._id
                                )
                              }

                              aria-label={`Delete ${announcement.title}`}

                              className="text-sm rounded-lg bg-red-50 p-1.5 text-red-700"
                            >
                              <Trash2 size={17} />
                            </button>

                          </div>

                        </td>

                      </tr>
                    )
                  )}

                </tbody>

              </table>

            </div>
          )}

        </section>

      </div>
    </main>
  );
};

export default ManageNoticesEvents;
