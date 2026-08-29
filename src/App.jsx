import { useState } from "react";
import "./App.css";

function App() {

  // ================= MOBILE MENU =================

  const [menuOpen, setMenuOpen] = useState(false);


  // ================= COMPLAINT TRACKING =================

  const [complaintId, setComplaintId] = useState("");
  const [trackingResult, setTrackingResult] = useState(null);


  // ================= REPORT FORM =================

  const [formData, setFormData] = useState({
    category: "",
    description: "",
    location: "",
    priority: "Medium",
    photo: null
  });

  const [submittedComplaint, setSubmittedComplaint] = useState(null);
  const [searchComplaint, setSearchComplaint] = useState("");
const [departmentFilter, setDepartmentFilter] = useState("All Departments");
const [statusFilter, setStatusFilter] = useState("All Status");
const [priorityFilter, setPriorityFilter] = useState("All Priority");
const [selectedComplaint, setSelectedComplaint] = useState(null);


const complaints = [
  {
    id: "CIV-2026-1048",
    issue: "Pothole",
    icon: "🛣️",
    location: "MG Road",
    department: "Road Department",
    priority: "Critical",
    status: "Pending",
    description:
      "Large pothole reported near the main road intersection."
  },

  {
    id: "CIV-2026-2056",
    issue: "Garbage",
    icon: "🗑️",
    location: "Sector 14",
    department: "Sanitation",
    priority: "High",
    status: "In Progress",
    description:
      "Garbage has not been collected for several days."
  },

  {
    id: "CIV-2026-3091",
    issue: "Streetlight",
    icon: "💡",
    location: "Civil Lines",
    department: "Electrical",
    priority: "Medium",
    status: "Resolved",
    description:
      "Streetlight was not working near the public park."
  },

  {
    id: "CIV-2026-4112",
    issue: "Water Leakage",
    icon: "💧",
    location: "Station Road",
    department: "Water Department",
    priority: "High",
    status: "In Progress",
    description:
      "Water pipeline leakage reported near Station Road."
  },

  {
    id: "CIV-2026-5287",
    issue: "Drainage",
    icon: "🚰",
    location: "Nehru Nagar",
    department: "Sanitation",
    priority: "Medium",
    status: "Pending",
    description:
      "Drainage blockage causing water accumulation."
  }
];

const filteredComplaints = complaints.filter((complaint) => {

  const searchMatch =
    complaint.id
      .toLowerCase()
      .includes(searchComplaint.toLowerCase());

  const departmentMatch =
    departmentFilter === "All Departments" ||
    complaint.department === departmentFilter;

  const statusMatch =
    statusFilter === "All Status" ||
    complaint.status === statusFilter;

  const priorityMatch =
    priorityFilter === "All Priority" ||
    complaint.priority === priorityFilter;

  return (
    searchMatch &&
    departmentMatch &&
    statusMatch &&
    priorityMatch
  );
});

  // ================= TRACK COMPLAINT =================

 // ================= COMPLAINT TRACKING =================

const handleTrackComplaint = () => {

  if (!complaintId.trim()) {

    setTrackingResult({
      type: "error",
      message: "Please enter a Complaint ID."
    });

    return;
  }

  const enteredId = complaintId.trim().toUpperCase();

  // Check whether the submitted complaint exists
  if (
    submittedComplaint &&
    enteredId === submittedComplaint.id
  ) {

    setTrackingResult({
      type: "success",
      message: "Complaint found successfully."
    });

  } else {

    // Demo complaint IDs
    const demoComplaintIds = [
      "CIV-2026-1048",
      "CIV-2026-2056",
      "CIV-2026-3091"
    ];

    if (demoComplaintIds.includes(enteredId)) {

      setTrackingResult({
        type: "success",
        message: "Complaint found successfully."
      });

    } else {

      setTrackingResult({
        type: "error",
        message:
          "Complaint ID not found. Please check the ID and try again."
      });

    }

  }
};



  // ================= FORM INPUT =================

  const handleInputChange = (e) => {

    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

  };


  // ================= PHOTO =================

  const handlePhotoChange = (e) => {

    const file = e.target.files[0];

    setFormData((previous) => ({
      ...previous,
      photo: file
    }));

  };


  // ================= SUBMIT COMPLAINT =================

  const handleSubmitComplaint = (e) => {

    e.preventDefault();


    // Basic validation

    if (
      !formData.category ||
      !formData.description ||
      !formData.location
    ) {

      alert("Please fill all required fields.");

      return;
    }


    // Generate complaint ID

    const randomNumber =
      Math.floor(1000 + Math.random() * 9000);

    const newComplaintId =
      `CIV-2026-${randomNumber}`;


    // Save submitted complaint in state

    setSubmittedComplaint({
      id: newComplaintId,
      category: formData.category,
      location: formData.location,
      priority: formData.priority
    });


    // Reset form

    setFormData({
      category: "",
      description: "",
      location: "",
      priority: "Medium",
      photo: null
    });


    // Scroll to result

    setTimeout(() => {

      document
        .getElementById("complaint-success")
        ?.scrollIntoView({
          behavior: "smooth",
          block: "center"
        });

    }, 100);

  };


  // ================= MOBILE MENU =================

  const handleMenuClick = () => {
    setMenuOpen(false);
  };


  return (
    <div className="app">

      {/* =====================================================
          NAVBAR
      ===================================================== */}

      <header className="navbar">

        <div className="container navbar-container">

          <div className="logo">

            <div className="logo-icon">
              🏛️
            </div>

            <div className="logo-text">

              <h2>
                Civic Command
              </h2>

              <span>
                Center
              </span>

            </div>

          </div>


          <nav
            className={`nav-menu ${
              menuOpen ? "mobile-open" : ""
            }`}
          >

            <a
              href="#home"
              onClick={handleMenuClick}
            >
              Home
            </a>

            <a
              href="#report"
              onClick={handleMenuClick}
            >
              Report Problem
            </a>

            <a
              href="#track"
              onClick={handleMenuClick}
            >
              Track Complaint
            </a>

            <a
              href="#officer"
              onClick={handleMenuClick}
            >
              Officer Portal
            </a>

          </nav>


          <button
            className="mobile-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "✕" : "☰"}
          </button>

        </div>

      </header>


      {/* =====================================================
          HERO
      ===================================================== */}

      <main>

        <section
          id="home"
          className="hero"
        >

          <div className="container hero-container">

            <div className="hero-content">

              <div className="hero-badge">
                🇮🇳 Smart Civic Management Platform
              </div>


              <h1>

                Building Smarter, Safer and

                <span>
                  {" "}More Responsive Cities
                </span>

              </h1>


              <p>
                Report civic problems, track resolutions
                and help authorities build a better and
                more responsive city for everyone.
              </p>


              <div className="hero-buttons">

                <a
                  href="#report"
                  className="btn btn-primary"
                >
                  Report a Problem
                </a>


                <a
                  href="#track"
                  className="btn btn-secondary"
                >
                  Track Complaint
                </a>

              </div>


              <div className="hero-trust">

                <span>
                  ✓ Citizen Powered
                </span>

                <span>
                  ✓ Transparent
                </span>

                <span>
                  ✓ Faster Resolution
                </span>

              </div>

            </div>


            {/* Dashboard */}

            <div className="hero-dashboard">

              <div className="dashboard-header">

                <div>

                  <span className="dashboard-label">
                    CITY COMMAND CENTER
                  </span>

                  <h3>
                    Live Civic Overview
                  </h3>

                </div>


                <div className="live-status">

                  <span></span>

                  LIVE

                </div>

              </div>


              <div className="mini-stats">

                <div className="mini-stat">

                  <span>
                    Total Reports
                  </span>

                  <strong>
                    2,481
                  </strong>

                </div>


                <div className="mini-stat">

                  <span>
                    Resolved
                  </span>

                  <strong className="green">
                    1,892
                  </strong>

                </div>


                <div className="mini-stat">

                  <span>
                    Critical
                  </span>

                  <strong className="red">
                    37
                  </strong>

                </div>

              </div>


              <div className="dashboard-map">

                <div className="map-grid"></div>

                <div className="map-road road-1"></div>

                <div className="map-road road-2"></div>

                <div className="map-road road-3"></div>


                <div className="map-marker marker-1">
                  !
                </div>

                <div className="map-marker marker-2">
                  !
                </div>

                <div className="map-marker marker-3">
                  !
                </div>

                <div className="map-marker marker-4">
                  ✓
                </div>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            STATISTICS
        ===================================================== */}

        <section className="statistics">

          <div className="container statistics-grid">

            <div className="stat-card">

              <div className="stat-icon blue">
                📊
              </div>

              <div>

                <strong>
                  2,481
                </strong>

                <span>
                  Total Reports
                </span>

              </div>

            </div>


            <div className="stat-card">

              <div className="stat-icon green">
                ✓
              </div>

              <div>

                <strong>
                  1,892
                </strong>

                <span>
                  Resolved
                </span>

              </div>

            </div>


            <div className="stat-card">

              <div className="stat-icon orange">
                ⏳
              </div>

              <div>

                <strong>
                  552
                </strong>

                <span>
                  In Progress
                </span>

              </div>

            </div>


            <div className="stat-card">

              <div className="stat-icon red">
                ⚠
              </div>

              <div>

                <strong>
                  37
                </strong>

                <span>
                  Critical Issues
                </span>

              </div>

            </div>


            <div className="stat-card">

              <div className="stat-icon purple">
                %
              </div>

              <div>

                <strong>
                  94%
                </strong>

                <span>
                  Resolution Rate
                </span>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            HOW IT WORKS
        ===================================================== */}

        <section className="how-it-works">

          <div className="container">

            <div className="section-heading">

              <span className="section-tag">
                SIMPLE PROCESS
              </span>

              <h2>
                How Civic Command Center Works
              </h2>

              <p>
                From reporting an issue to getting it resolved,
                every step is transparent and trackable.
              </p>

            </div>


            <div className="process-grid">

              <div className="process-card">

                <div className="process-number">
                  01
                </div>

                <div className="process-icon">
                  📝
                </div>

                <h3>
                  Report
                </h3>

                <p>
                  Citizens report civic problems.
                </p>

              </div>


              <div className="process-arrow">
                →
              </div>


              <div className="process-card">

                <div className="process-number">
                  02
                </div>

                <div className="process-icon">
                  🔍
                </div>

                <h3>
                  Verify
                </h3>

                <p>
                  Authorities verify the complaint.
                </p>

              </div>


              <div className="process-arrow">
                →
              </div>


              <div className="process-card">

                <div className="process-number">
                  03
                </div>

                <div className="process-icon">
                  👨‍💼
                </div>

                <h3>
                  Assign
                </h3>

                <p>
                  Complaint goes to the responsible department.
                </p>

              </div>


              <div className="process-arrow">
                →
              </div>


              <div className="process-card">

                <div className="process-number">
                  04
                </div>

                <div className="process-icon">
                  🛠️
                </div>

                <h3>
                  Resolve
                </h3>

                <p>
                  The team works on the civic issue.
                </p>

              </div>


              <div className="process-arrow">
                →
              </div>


              <div className="process-card">

                <div className="process-number">
                  05
                </div>

                <div className="process-icon">
                  📍
                </div>

                <h3>
                  Track
                </h3>

                <p>
                  Citizens track the complaint status.
                </p>

              </div>

            </div>

          </div>

        </section>


        {/* =====================================================
            REPORT SECTION
        ===================================================== */}

        <section
          id="report"
          className="civic-issues"
        >

          <div className="container">

            <div className="section-heading">

              <span className="section-tag">
                REPORT CIVIC ISSUES
              </span>

              <h2>
                Report a Problem
              </h2>

              <p>
                Fill in the details below to submit a
                civic complaint.
              </p>

            </div>


            {/* ================= FORM ================= */}

            <div className="report-form-container">

              <form
                className="report-form"
                onSubmit={handleSubmitComplaint}
              >

                {/* Category */}

                <div className="form-group">

                  <label htmlFor="category">
                    Issue Category *
                  </label>

                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                  >

                    <option value="">
                      Select an issue
                    </option>

                    <option value="Potholes">
                      🛣️ Potholes
                    </option>

                    <option value="Garbage">
                      🗑️ Garbage
                    </option>

                    <option value="Streetlights">
                      💡 Streetlights
                    </option>

                    <option value="Water Leakage">
                      💧 Water Leakage
                    </option>

                    <option value="Traffic Signals">
                      🚦 Traffic Signals
                    </option>

                    <option value="Drainage">
                      🚰 Drainage
                    </option>

                    <option value="Public Parks">
                      🌳 Public Parks
                    </option>

                    <option value="Road Damage">
                      🏗️ Road Damage
                    </option>

                  </select>

                </div>


                {/* Location */}

                <div className="form-group">

                  <label htmlFor="location">
                    Location *
                  </label>

                  <input
                    type="text"
                    id="location"
                    name="location"
                    value={formData.location}
                    onChange={handleInputChange}
                    placeholder="Enter problem location"
                  />

                </div>


                {/* Description */}

                <div className="form-group full-width">

                  <label htmlFor="description">
                    Problem Description *
                  </label>

                  <textarea
                    id="description"
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Describe the problem..."
                    rows="5"
                  ></textarea>

                </div>


                {/* Priority */}

                <div className="form-group">

                  <label htmlFor="priority">
                    Priority
                  </label>

                  <select
                    id="priority"
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                  >

                    <option value="Low">
                      🟢 Low
                    </option>

                    <option value="Medium">
                      🟡 Medium
                    </option>

                    <option value="High">
                      🟠 High
                    </option>

                    <option value="Critical">
                      🔴 Critical
                    </option>

                  </select>

                </div>


                {/* Photo */}

                <div className="form-group">

                  <label htmlFor="photo">
                    Upload Photo
                  </label>

                  <input
                    type="file"
                    id="photo"
                    name="photo"
                    accept="image/*"
                    onChange={handlePhotoChange}
                  />

                  {formData.photo && (

                    <small>
                      Selected: {formData.photo.name}
                    </small>

                  )}

                </div>


                {/* Submit */}

                <div className="form-submit full-width">

                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    Submit Complaint
                  </button>

                </div>

              </form>


              {/* ================= SUCCESS ================= */}

              {submittedComplaint && (

                <div
                  id="complaint-success"
                  className="complaint-success"
                >

                  <div className="success-icon">
                    ✓
                  </div>

                  <h3>
                    Complaint Submitted Successfully!
                  </h3>

                  <p>
                    Your complaint has been registered.
                  </p>

                  <div className="complaint-id-display">

                    <span>
                      Your Complaint ID
                    </span>

                    <strong>
                      {submittedComplaint.id}
                    </strong>

                  </div>

                  <p className="success-note">
                    Please save this ID to track your complaint.
                  </p>

                </div>

              )}

            </div>

          </div>

        </section>


        {/* =====================================================
            TRACK COMPLAINT
        ===================================================== */}

        <section
          id="track"
          className="track-section"
        >

          <div className="container track-container">

            <div className="track-content">

              <span className="section-tag">
                COMPLAINT TRACKING
              </span>

              <h2>
                Track Your Complaint
              </h2>

              <p>
                Enter your complaint ID to see the latest
                status of your civic issue.
              </p>

            </div>


            <div className="track-box">

              <label htmlFor="complaint-id">
                Complaint ID
              </label>


              <div className="track-input">

                <input
                  type="text"
                  id="complaint-id"
                  value={complaintId}
                  onChange={(e) =>
                    setComplaintId(e.target.value)
                  }
                  placeholder="Example: CIV-2026-1048"
                />


                <button
                  onClick={handleTrackComplaint}
                >
                  Track Complaint
                </button>

              </div>


              <small>
                Example: CIV-2026-1048
              </small>

{trackingResult && (

  <div className="tracking-result">

    <div
      className={
        trackingResult.type === "success"
          ? "tracking-message success"
          : "tracking-message error"
      }
    >
      {trackingResult.message}
    </div>


    {trackingResult.type === "success" && (

      <div className="complaint-timeline">

        <div className="timeline-item completed">

          <div className="timeline-dot">
            ✓
          </div>

          <div className="timeline-content">

            <h4>
              Complaint Submitted
            </h4>

            <p>
              Your complaint has been registered successfully.
            </p>

          </div>

        </div>


        <div className="timeline-line"></div>


        <div className="timeline-item completed">

          <div className="timeline-dot">
            ✓
          </div>

          <div className="timeline-content">

            <h4>
              Complaint Verified
            </h4>

            <p>
              The complaint has been verified by the civic authority.
            </p>

          </div>

        </div>


        <div className="timeline-line"></div>


        <div className="timeline-item active">

          <div className="timeline-dot">
            3
          </div>

          <div className="timeline-content">

            <h4>
              Work In Progress
            </h4>

            <p>
              The responsible department is working on the issue.
            </p>

          </div>

        </div>


        <div className="timeline-line"></div>


        <div className="timeline-item">

          <div className="timeline-dot">
            4
          </div>

          <div className="timeline-content">

            <h4>
              Resolved
            </h4>

            <p>
              Waiting for the civic issue to be resolved.
            </p>

          </div>

        </div>

      </div>

    )}

  </div>

)}


            </div>

          </div>

        </section>


        {/* =====================================================
            OFFICER PORTAL
        ===================================================== */}

       {/* =====================================================
    OFFICER DASHBOARD
===================================================== */}

<section
  id="officer"
  className="officer-section"
>

  <div className="container">

    <div className="section-heading officer-heading">

      <span className="section-tag">
        OFFICER COMMAND CENTER
      </span>

      <h2>
        Civic Complaint Dashboard
      </h2>

      <p>
        Monitor, prioritize and manage civic complaints
        from one centralized dashboard.
      </p>

    </div>


    {/* ================= DASHBOARD STATS ================= */}

    <div className="officer-stats">

      <div className="officer-stat-card">

        <div className="officer-stat-icon blue">
          📊
        </div>

        <div>
          <span>Total Complaints</span>
          <strong>2,481</strong>
        </div>

      </div>


      <div className="officer-stat-card">

        <div className="officer-stat-icon red">
          🚨
        </div>

        <div>
          <span>Critical Issues</span>
          <strong>37</strong>
        </div>

      </div>


      <div className="officer-stat-card">

        <div className="officer-stat-icon orange">
          ⏳
        </div>

        <div>
          <span>Pending</span>
          <strong>552</strong>
        </div>

      </div>


      <div className="officer-stat-card">

        <div className="officer-stat-icon green">
          ✓
        </div>

        <div>
          <span>Resolved</span>
          <strong>1,892</strong>
        </div>

      </div>

    </div>


    {/* ================= COMPLAINT TABLE ================= */}

    <div className="complaint-dashboard">

      <div className="dashboard-top">

        <div>

          <h3>
            Recent Complaints
          </h3>

          <p>
            Latest civic complaints reported by citizens.
          </p>

        </div>


        <button
          className="refresh-btn"
          onClick={() => alert("Dashboard refreshed!")}
        >
          ↻ Refresh
        </button>

      </div>


      {/* Search and Filters */}

     <div className="dashboard-filters">

  <input
    type="text"
    placeholder="🔍 Search Complaint ID..."
    value={searchComplaint}
    onChange={(e) =>
      setSearchComplaint(e.target.value)
    }
  />


  <select
    value={departmentFilter}
    onChange={(e) =>
      setDepartmentFilter(e.target.value)
    }
  >

    <option>
      All Departments
    </option>

    <option>
      Road Department
    </option>

    <option>
      Sanitation
    </option>

    <option>
      Water Department
    </option>

    <option>
      Electrical
    </option>

  </select>


  <select
    value={statusFilter}
    onChange={(e) =>
      setStatusFilter(e.target.value)
    }
  >

    <option>
      All Status
    </option>

    <option>
      Pending
    </option>

    <option>
      In Progress
    </option>

    <option>
      Resolved
    </option>

  </select>


  <select
    value={priorityFilter}
    onChange={(e) =>
      setPriorityFilter(e.target.value)
    }
  >

    <option>
      All Priority
    </option>

    <option>
      Critical
    </option>

    <option>
      High
    </option>

    <option>
      Medium
    </option>

    <option>
      Low
    </option>

  </select>

</div>

      {/* Table */}

      <div className="table-wrapper">

        <table className="complaint-table">

          <thead>

            <tr>

              <th>
                Complaint ID
              </th>

              <th>
                Issue
              </th>

              <th>
                Location
              </th>

              <th>
                Department
              </th>

              <th>
                Priority
              </th>

              <th>
                Status
              </th>

              <th>
                Action
              </th>

            </tr>

          </thead>


  <tbody>

  {filteredComplaints.length > 0 ? (

    filteredComplaints.map((complaint) => (

      <tr key={complaint.id}>

        <td>
          <strong>
            {complaint.id}
          </strong>
        </td>


        <td>
          {complaint.icon} {complaint.issue}
        </td>


        <td>
          {complaint.location}
        </td>


        <td>
          {complaint.department}
        </td>


        <td>

          <span
            className={`priority ${
              complaint.priority.toLowerCase()
            }`}
          >
            {complaint.priority}
          </span>

        </td>


        <td>

          <span
            className={`status ${
              complaint.status === "In Progress"
                ? "progress"
                : complaint.status.toLowerCase()
            }`}
          >
            {complaint.status}
          </span>

        </td>


        <td>

          <button
            className="view-btn"
            onClick={() =>
              setSelectedComplaint(complaint)
            }
          >
            View
          </button>

        </td>

      </tr>

    ))

  ) : (

    <tr>

      <td
        colSpan="7"
        className="no-results"
      >
        No complaints found.
      </td>

    </tr>

  )}

</tbody>


        </table>

      </div>

    </div>

  </div>
 
</section>
{selectedComplaint && (

  <div className="complaint-modal-overlay">

    <div className="complaint-modal">

      <div className="modal-header">

        <div>

          <span className="section-tag">
            COMPLAINT DETAILS
          </span>

          <h3>
            {selectedComplaint.id}
          </h3>

        </div>


        <button
          className="modal-close"
          onClick={() =>
            setSelectedComplaint(null)
          }
        >
          ✕
        </button>

      </div>


      <div className="modal-content">

        <div className="modal-detail">

          <span>
            Issue
          </span>

          <strong>
            {selectedComplaint.icon}{" "}
            {selectedComplaint.issue}
          </strong>

        </div>


        <div className="modal-detail">

          <span>
            Location
          </span>

          <strong>
            📍 {selectedComplaint.location}
          </strong>

        </div>


        <div className="modal-detail">

          <span>
            Department
          </span>

          <strong>
            🏢 {selectedComplaint.department}
          </strong>

        </div>


        <div className="modal-detail">

          <span>
            Priority
          </span>

          <strong>
            {selectedComplaint.priority}
          </strong>

        </div>


        <div className="modal-detail">

          <span>
            Status
          </span>

          <strong>
            {selectedComplaint.status}
          </strong>

        </div>


        <div className="modal-description">

          <span>
            Description
          </span>

          <p>
            {selectedComplaint.description}
          </p>

        </div>

      </div>


      <div className="modal-actions">

        <button
          className="modal-secondary"
          onClick={() =>
            setSelectedComplaint(null)
          }
        >
          Close
        </button>


        <button
          className="modal-primary"
          onClick={() =>
            alert(
              `Complaint ${selectedComplaint.id} assigned successfully!`
            )
          }
        >
          Assign Complaint
        </button>

      </div>

    </div>

  </div>

)}

</main>

      {/* =====================================================
          FOOTER
      ===================================================== */}

      <footer className="footer">

        <div className="container footer-container">

          <div className="footer-brand">

            <div className="logo">

              <div className="logo-icon">
                🏛️
              </div>

              <div className="logo-text">

                <h2>
                  Civic Command
                </h2>

                <span>
                  Center
                </span>

              </div>

            </div>


            <p>
              A smart civic platform connecting citizens
              and authorities for better cities.
            </p>

          </div>


          <div className="footer-column">

            <h3>
              Platform
            </h3>

            <a href="#home">
              Home
            </a>

            <a href="#report">
              Report Problem
            </a>

            <a href="#track">
              Track Complaint
            </a>

            <a href="#officer">
              Officer Portal
            </a>

          </div>


          <div className="footer-column">

            <h3>
              Issue Categories
            </h3>

            <a href="#report">
              Roads
            </a>

            <a href="#report">
              Garbage
            </a>

            <a href="#report">
              Water
            </a>

            <a href="#report">
              Streetlights
            </a>

          </div>


          <div className="footer-column">

            <h3>
              About
            </h3>

            <a href="#home">
              About Us
            </a>

            <a href="#home">
              How It Works
            </a>

            <a href="#home">
              Privacy
            </a>

            <a href="#home">
              Contact
            </a>

          </div>

        </div>


        <div className="footer-bottom">

          <div className="container">

            <p>
              © 2026 Civic Command Center.
              Built for smarter and more responsive cities.
            </p>

          </div>

        </div>

      </footer>

    </div>
  );
}

export default App;
